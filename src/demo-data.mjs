export const graphData = {
  locations: [
    { id: 'hyderabad', name: 'Hyderabad, India', region: 'India' },
    { id: 'bengaluru', name: 'Bengaluru, India', region: 'India' },
    { id: 'pune', name: 'Pune, India', region: 'India' },
    { id: 'remote-india', name: 'Remote · India', region: 'India' }
  ],
  skills: [
    ['java', 'Java', 'Backend', 'Object-oriented programming for dependable services.'],
    ['spring', 'Spring Boot', 'Backend', 'Framework for production Java APIs.'],
    ['rest', 'REST APIs', 'Backend', 'Designing clear HTTP interfaces.'],
    ['microservices', 'Microservices', 'Architecture', 'Designing independently deployable services.'],
    ['docker', 'Docker', 'DevOps', 'Packaging applications as containers.'],
    ['kubernetes', 'Kubernetes', 'DevOps', 'Orchestrating container workloads.'],
    ['sql', 'SQL', 'Data', 'Querying and modeling relational data.'],
    ['postgres', 'PostgreSQL', 'Data', 'Production relational database fundamentals.'],
    ['python', 'Python', 'Data', 'A versatile language for data and automation.'],
    ['machine-learning', 'Machine Learning', 'AI', 'Building predictive models from data.'],
    ['react', 'React', 'Frontend', 'Building accessible interfaces from components.'],
    ['javascript', 'JavaScript', 'Frontend', 'The language of interactive web applications.'],
    ['node', 'Node.js', 'Backend', 'JavaScript runtime for services and APIs.'],
    ['typescript', 'TypeScript', 'Frontend', 'Safer JavaScript for larger applications.'],
    ['aws', 'AWS', 'Cloud', 'Cloud infrastructure and managed services.'],
    ['cypher', 'Cypher', 'Data', 'Query language for connected graph data.']
  ].map(([id, name, category, description]) => ({ id, name, category, description })),
  companies: [
    { id: 'wexa', name: 'Wexa AI', industry: 'Artificial intelligence', size: '51–200', color: '#9FE870', website: 'wexa.ai', about: 'A product studio applying AI and graph intelligence to real business workflows.' },
    { id: 'nimbus', name: 'Nimbus Labs', industry: 'Cloud infrastructure', size: '201–500', color: '#8ED5FF', website: 'nimbus.example', about: 'A remote-first team making modern cloud infrastructure approachable.' },
    { id: 'orbit', name: 'Orbit Commerce', industry: 'Commerce technology', size: '501–1,000', color: '#FFD166', website: 'orbit.example', about: 'Commerce tools that help independent brands deliver exceptional experiences.' },
    { id: 'terra', name: 'Terra Systems', industry: 'Climate technology', size: '51–200', color: '#FF9A76', website: 'terra.example', about: 'Data products for a more resilient, lower-carbon world.' },
    { id: 'lattice', name: 'Lattice Health', industry: 'Health technology', size: '201–500', color: '#C6B6FF', website: 'lattice.example', about: 'Thoughtful machine learning tools for preventative care teams.' }
  ],
  users: [
    { id: 'srivenkat', name: 'Perala Srivenkat', headline: 'Early-career developer building reliable backend systems', location: 'Hyderabad, India', target: 'Backend Developer', skills: [{ id: 'java', proficiency: 86 }, { id: 'sql', proficiency: 78 }, { id: 'javascript', proficiency: 72 }, { id: 'node', proficiency: 68 }, { id: 'python', proficiency: 60 }] },
    { id: 'aisha', name: 'Aisha Khan', headline: 'Frontend engineer focused on thoughtful product experiences', location: 'Bengaluru, India', target: 'Frontend Developer', skills: [{ id: 'react', proficiency: 90 }, { id: 'typescript', proficiency: 82 }, { id: 'javascript', proficiency: 88 }, { id: 'rest', proficiency: 58 }] },
    { id: 'rohan', name: 'Rohan Mehta', headline: 'Data analyst transitioning into applied machine learning', location: 'Pune, India', target: 'Data Scientist', skills: [{ id: 'python', proficiency: 82 }, { id: 'sql', proficiency: 89 }, { id: 'postgres', proficiency: 68 }, { id: 'machine-learning', proficiency: 54 }] }
  ],
  jobs: [
    { id: 'backend-wexa', title: 'Backend Developer', companyId: 'wexa', locationId: 'hyderabad', location: 'Hyderabad, India', workMode: 'Hybrid', experience: '1–3 years', salary: '₹8–14 LPA', description: 'Build the dependable services that power AI-assisted workflows.', requirements: [{ id: 'java', weight: 3 }, { id: 'spring', weight: 3 }, { id: 'sql', weight: 2 }, { id: 'rest', weight: 3 }, { id: 'docker', weight: 2 }] },
    { id: 'platform-nimbus', title: 'Platform Engineer', companyId: 'nimbus', locationId: 'remote-india', location: 'Remote · India', workMode: 'Remote', experience: '2–4 years', salary: '₹14–20 LPA', description: 'Create the cloud foundation that lets product teams ship with confidence.', requirements: [{ id: 'java', weight: 2 }, { id: 'docker', weight: 3 }, { id: 'kubernetes', weight: 3 }, { id: 'aws', weight: 3 }, { id: 'microservices', weight: 2 }] },
    { id: 'fullstack-orbit', title: 'Full-stack Developer', companyId: 'orbit', locationId: 'bengaluru', location: 'Bengaluru, India', workMode: 'Hybrid', experience: '1–3 years', salary: '₹10–16 LPA', description: 'Shape fast, polished merchant experiences across browser and API.', requirements: [{ id: 'react', weight: 3 }, { id: 'typescript', weight: 3 }, { id: 'node', weight: 3 }, { id: 'sql', weight: 2 }, { id: 'rest', weight: 2 }] },
    { id: 'data-terra', title: 'Data Engineer', companyId: 'terra', locationId: 'remote-india', location: 'Remote · India', workMode: 'Remote', experience: '1–3 years', salary: '₹11–17 LPA', description: 'Turn climate signals into trustworthy, analysis-ready data products.', requirements: [{ id: 'python', weight: 3 }, { id: 'sql', weight: 3 }, { id: 'postgres', weight: 2 }, { id: 'docker', weight: 2 }, { id: 'aws', weight: 2 }] },
    { id: 'ml-lattice', title: 'ML Engineer', companyId: 'lattice', locationId: 'pune', location: 'Pune, India', workMode: 'Hybrid', experience: '2–4 years', salary: '₹15–23 LPA', description: 'Deploy machine-learning systems that help care teams act sooner.', requirements: [{ id: 'python', weight: 3 }, { id: 'machine-learning', weight: 3 }, { id: 'docker', weight: 2 }, { id: 'aws', weight: 2 }, { id: 'rest', weight: 2 }] },
    { id: 'graph-wexa', title: 'Graph Data Engineer', companyId: 'wexa', locationId: 'hyderabad', location: 'Hyderabad, India', workMode: 'Hybrid', experience: '1–3 years', salary: '₹10–16 LPA', description: 'Model knowledge and build graph-powered product intelligence.', requirements: [{ id: 'python', weight: 2 }, { id: 'cypher', weight: 3 }, { id: 'sql', weight: 2 }, { id: 'docker', weight: 2 }, { id: 'rest', weight: 2 }] }
  ],
  skillEdges: [
    ['java', 'spring'], ['spring', 'rest'], ['rest', 'microservices'], ['microservices', 'docker'], ['docker', 'kubernetes'], ['docker', 'aws'],
    ['sql', 'postgres'], ['postgres', 'python'], ['python', 'machine-learning'], ['javascript', 'typescript'], ['javascript', 'react'], ['node', 'rest'], ['node', 'typescript'], ['python', 'cypher']
  ].map(([from, to]) => ({ from, to })),
  relatedSkills: [['java', 'node'], ['java', 'sql'], ['spring', 'microservices'], ['docker', 'aws'], ['python', 'cypher'], ['react', 'typescript'], ['sql', 'cypher']].map(([from, to]) => ({ from, to }))
};

const byId = (items, id) => items.find(item => item.id === id);
const skillName = id => byId(graphData.skills, id)?.name || id;
const company = id => byId(graphData.companies, id);

export function demoProfile(userId) {
  const user = byId(graphData.users, userId);
  if (!user) return null;
  return { ...user, skills: user.skills.map(({ id, proficiency }) => ({ id, name: skillName(id), proficiency, category: byId(graphData.skills, id)?.category })) };
}

export function demoRecommendations(userId) {
  const user = byId(graphData.users, userId); if (!user) return [];
  const owned = new Set(user.skills.map(skill => skill.id));
  return graphData.jobs.map(job => {
    const total = job.requirements.reduce((sum, requirement) => sum + requirement.weight, 0);
    const matched = job.requirements.filter(requirement => owned.has(requirement.id));
    const points = matched.reduce((sum, requirement) => sum + requirement.weight, 0);
    const missing = job.requirements.filter(requirement => !owned.has(requirement.id)).map(requirement => skillName(requirement.id));
    return { ...job, company: company(job.companyId), matchPercent: Math.round((points / total) * 100), matchedSkills: matched.map(requirement => skillName(requirement.id)), missingSkills: missing, totalRequirements: job.requirements.length };
  }).sort((a, b) => b.matchPercent - a.matchPercent);
}

function findRoute(startIds, targetId) {
  const queue = startIds.map(id => [id]); const visited = new Set(startIds);
  while (queue.length) {
    const route = queue.shift(); const current = route.at(-1);
    if (current === targetId) return route;
    for (const edge of graphData.skillEdges.filter(item => item.from === current)) {
      if (!visited.has(edge.to)) { visited.add(edge.to); queue.push([...route, edge.to]); }
    }
  }
  return null;
}

export function demoLearningPath(userId, jobId) {
  const user = byId(graphData.users, userId); const job = byId(graphData.jobs, jobId); if (!user || !job) return null;
  const owned = new Set(user.skills.map(skill => skill.id));
  const missing = job.requirements.filter(requirement => !owned.has(requirement.id)).map(requirement => requirement.id);
  const routes = missing.map(target => ({ target, route: findRoute([...owned], target) })).filter(item => item.route);
  return { jobId, jobTitle: job.title, missingSkills: missing.map(skillName), routes: routes.map(({ target, route }) => ({ target: skillName(target), steps: route.map(skillName) })) };
}

export function demoGraph(userId, jobId) {
  const user = demoProfile(userId); const job = demoRecommendations(userId).find(item => item.id === jobId); if (!user || !job) return null;
  return { user: user.name, job: job.title, company: job.company.name, matchedSkills: job.matchedSkills, missingSkills: job.missingSkills };
}

export function demoOverview(userId = 'srivenkat') {
  const topMatch = demoRecommendations(userId)[0];
  return { jobs: graphData.jobs.length, skills: graphData.skills.length, companies: graphData.companies.length, locations: graphData.locations.length, topMatch: topMatch ? { title: topMatch.title, score: topMatch.matchPercent } : null };
}

export function demoJob(userId, jobId) { return demoRecommendations(userId).find(job => job.id === jobId) || null; }

export function demoCompany(companyId) {
  const item = company(companyId); if (!item) return null;
  const jobs = graphData.jobs.filter(job => job.companyId === companyId).map(job => ({ ...job, requirements: job.requirements.map(requirement => ({ ...requirement, name: skillName(requirement.id) })) }));
  return { ...item, jobs };
}

export function demoSkills() {
  return graphData.skills.map(skill => ({
    ...skill,
    candidateCount: graphData.users.filter(user => user.skills.some(item => item.id === skill.id)).length,
    jobCount: graphData.jobs.filter(job => job.requirements.some(item => item.id === skill.id)).length,
    relatedCount: graphData.relatedSkills.filter(edge => edge.from === skill.id || edge.to === skill.id).length
  })).sort((a, b) => b.jobCount - a.jobCount || a.name.localeCompare(b.name));
}

export function demoSkill(skillId) {
  const skill = byId(graphData.skills, skillId); if (!skill) return null;
  const linkedIds = graphData.relatedSkills.filter(edge => edge.from === skillId || edge.to === skillId).flatMap(edge => [edge.from, edge.to]).filter(id => id !== skillId);
  const nextIds = graphData.skillEdges.filter(edge => edge.from === skillId).map(edge => edge.to);
  return { ...skill, related: [...new Set(linkedIds)].map(id => ({ id, name: skillName(id) })), unlocks: nextIds.map(id => ({ id, name: skillName(id) })), jobs: graphData.jobs.filter(job => job.requirements.some(requirement => requirement.id === skillId)).map(job => ({ id: job.id, title: job.title, company: company(job.companyId).name })) };
}

export function demoExplorerGraph(userId, requestedJobId) {
  const user = demoProfile(userId); if (!user) return null;
  const job = byId(graphData.jobs, requestedJobId) || demoRecommendations(userId)[0]; if (!job) return null;
  const owner = new Set(user.skills.map(skill => skill.id)); const org = company(job.companyId); const location = byId(graphData.locations, job.locationId);
  const nodes = [
    { id: `user:${user.id}`, label: user.name, type: 'user', subtitle: 'Candidate' },
    { id: `job:${job.id}`, label: job.title, type: 'job', subtitle: 'Target role' },
    { id: `company:${org.id}`, label: org.name, type: 'company', subtitle: org.industry },
    { id: `location:${location.id}`, label: location.name, type: 'location', subtitle: 'Location' }
  ];
  const links = [{ source: `company:${org.id}`, target: `job:${job.id}`, label: 'OFFERS' }, { source: `job:${job.id}`, target: `location:${location.id}`, label: 'LOCATED_IN' }];
  user.skills.forEach(skill => { nodes.push({ id: `skill:${skill.id}`, label: skill.name, type: 'skill', subtitle: `${skill.proficiency}% proficiency` }); links.push({ source: `user:${user.id}`, target: `skill:${skill.id}`, label: 'HAS_SKILL' }); });
  job.requirements.forEach(requirement => { const skill = byId(graphData.skills, requirement.id); if (!nodes.some(node => node.id === `skill:${skill.id}`)) nodes.push({ id: `skill:${skill.id}`, label: skill.name, type: 'gap', subtitle: 'Missing requirement' }); links.push({ source: `job:${job.id}`, target: `skill:${skill.id}`, label: owner.has(skill.id) ? 'REQUIRES · matched' : 'REQUIRES · gap' }); });
  return { nodes, links, focus: { user: user.name, job: job.title, company: org.name, location: location.name } };
}
