import { databaseMode, driver, read, recordToObject, write } from '../config.mjs';
import { randomUUID } from 'node:crypto';
import { queries } from '../queries.mjs';
import { graphData, demoCompany, demoExplorerGraph, demoGraph, demoJob, demoLearningPath, demoOverview, demoProfile, demoRecommendations, demoSkill, demoSkills } from '../../demo-data.mjs';

const fromRecords = result => result.records.map(recordToObject);
const first = result => result.records.length ? recordToObject(result.records[0]) : null;

export async function health() {
  if (databaseMode === 'demo') return { status: 'demo', message: 'Interactive demo graph is active. Add your local password and set DEMO_MODE=false to query CognoDB.' };
  try { await driver.verifyConnectivity(); return { status: 'connected', message: 'Live CognoDB graph connected.' }; }
  catch (error) { return { status: 'unavailable', message: 'CognoDB is unreachable. Verify URI, password, and network access.', detail: error.code }; }
}
export async function listUsers() { return databaseMode === 'demo' ? graphData.users.map(({ id, name, headline, location, target }) => ({ id, name, headline, location, target })) : fromRecords(await read(queries.users)); }
export async function profile(userId) { return databaseMode === 'demo' ? demoProfile(userId) : first(await read(queries.profile, { userId })); }
export async function recommendations(userId) { return databaseMode === 'demo' ? demoRecommendations(userId) : fromRecords(await read(queries.recommendations, { userId })); }
export async function overview(userId) {
  if (databaseMode === 'demo') return demoOverview(userId);
  const data = first(await read(queries.overview)); const jobs = await recommendations(userId); return { ...data, topMatch: jobs[0] ? { title: jobs[0].title, score: jobs[0].matchPercent } : null };
}
export async function job(userId, jobId) {
  if (databaseMode === 'demo') return demoJob(userId, jobId);
  const item = first(await read(queries.job, { jobId })); if (!item) return null;
  const matched = await recommendations(userId); const recommendation = matched.find(value => value.id === jobId);
  return { ...item, ...recommendation, company: item.company, requirements: item.requirements };
}
export async function company(companyId) { return databaseMode === 'demo' ? demoCompany(companyId) : first(await read(queries.company, { companyId })); }
export async function skills() { return databaseMode === 'demo' ? demoSkills() : fromRecords(await read(queries.skills)); }
export async function skill(skillId) { return databaseMode === 'demo' ? demoSkill(skillId) : first(await read(queries.skill, { skillId })); }
export async function saveUserSkill(userId, skillId, proficiency) {
  const score = Math.max(1, Math.min(100, Number(proficiency)));
  if (!Number.isFinite(score)) throw new Error('Proficiency must be a number from 1 to 100.');
  if (databaseMode === 'demo') {
    const user = graphData.users.find(item => item.id === userId); const item = user?.skills.find(value => value.id === skillId);
    if (!user || !graphData.skills.some(value => value.id === skillId)) return null;
    if (item) item.proficiency = score; else user.skills.push({ id: skillId, proficiency: score });
    return demoProfile(userId);
  }
  await write(queries.saveUserSkill, { userId, skillId, proficiency: score });
  return profile(userId);
}
export async function createUser(input = {}) {
  const name = String(input.name || '').trim();
  const location = String(input.location || '').trim();
  const target = String(input.target || '').trim();
  const headline = String(input.headline || '').trim() || `Candidate exploring ${target || 'new opportunities'}`;
  const requestedSkills = Array.isArray(input.skills) ? input.skills : [];
  const skills = [...new Map(requestedSkills.map(item => [String(item?.id || '').trim(), Math.max(1, Math.min(100, Number(item?.proficiency)))]))]
    .filter(([id, proficiency]) => id && Number.isFinite(proficiency))
    .map(([id, proficiency]) => ({ id, proficiency }));
  if (!name || !location || !target) throw new Error('Registration: name, location, and career direction are required.');
  if (!skills.length) throw new Error('Registration: add at least one initial skill to receive recommendations.');
  if (databaseMode === 'demo') {
    const id = `candidate-${randomUUID().slice(0, 8)}`;
    graphData.users.push({ id, name, headline, location, target, skills });
    return demoProfile(id);
  }
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'candidate';
  const id = `${slug}-${randomUUID().slice(0, 8)}`;
  await write(queries.createUser, { id, name, headline, location, target, skills });
  return profile(id);
}
export async function learningPath(userId, jobId) {
  if (databaseMode === 'demo') return demoLearningPath(userId, jobId);
  const [jobInfo, routes] = await Promise.all([read(queries.jobTitle, { jobId }), read(queries.learningPath, { userId, jobId })]);
  return { jobId, jobTitle: jobInfo.records[0]?.get('title') || 'Selected job', routes: fromRecords(routes) };
}
export async function graphContext(userId, jobId) { return databaseMode === 'demo' ? demoGraph(userId, jobId) : await buildGraphContext(userId, jobId); }
export async function explorerGraph(userId, jobId) {
  if (databaseMode === 'demo') return demoExplorerGraph(userId, jobId);
  const [person, selectedJob] = await Promise.all([profile(userId), job(userId, jobId)]); if (!person || !selectedJob) return null;
  const owned = new Set(person.skills.map(item => item.id)); const location = selectedJob.locationNode || { id: selectedJob.location, name: selectedJob.location, region: '' };
  const nodes = [{ id: `user:${person.id}`, label: person.name, type: 'user', subtitle: 'Candidate' }, { id: `job:${selectedJob.id}`, label: selectedJob.title, type: 'job', subtitle: 'Target role' }, { id: `company:${selectedJob.company.id}`, label: selectedJob.company.name, type: 'company', subtitle: selectedJob.company.industry }, { id: `location:${location.id}`, label: location.name, type: 'location', subtitle: 'Location' }];
  const links = [{ source: `company:${selectedJob.company.id}`, target: `job:${selectedJob.id}`, label: 'OFFERS' }, { source: `job:${selectedJob.id}`, target: `location:${location.id}`, label: 'LOCATED_IN' }];
  person.skills.forEach(item => { nodes.push({ id: `skill:${item.id}`, label: item.name, type: 'skill', subtitle: `${item.proficiency}% proficiency` }); links.push({ source: `user:${person.id}`, target: `skill:${item.id}`, label: 'HAS_SKILL' }); });
  selectedJob.requirements.forEach(item => { if (!nodes.some(node => node.id === `skill:${item.id}`)) nodes.push({ id: `skill:${item.id}`, label: item.name, type: 'gap', subtitle: 'Missing requirement' }); links.push({ source: `job:${selectedJob.id}`, target: `skill:${item.id}`, label: owned.has(item.id) ? 'REQUIRES · matched' : 'REQUIRES · gap' }); });
  return { nodes, links, focus: { user: person.name, job: selectedJob.title, company: selectedJob.company.name, location: location.name } };
}
async function buildGraphContext(userId, jobId) {
  const [person, selectedJob] = await Promise.all([profile(userId), job(userId, jobId)]); if (!person || !selectedJob) return null;
  const owned = new Set(person.skills.map(item => item.name));
  return { user: person.name, job: selectedJob.title, company: selectedJob.company.name, matchedSkills: selectedJob.requirements.filter(item => owned.has(item.name)).map(item => item.name), missingSkills: selectedJob.requirements.filter(item => !owned.has(item.name)).map(item => item.name) };
}
