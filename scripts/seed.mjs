import 'dotenv/config';
import dns from 'node:dns';
import neo4j from 'neo4j-driver';
import { graphData } from '../src/demo-data.mjs';

// Keep seed connectivity consistent with the application on Windows networks.
dns.setDefaultResultOrder('ipv4first');

if (!process.env.COGNODB_URI || !process.env.COGNODB_PASSWORD) throw new Error('Set COGNODB_URI and COGNODB_PASSWORD in .env before seeding CognoDB.');
const driver = neo4j.driver(process.env.COGNODB_URI, neo4j.auth.basic(process.env.COGNODB_USERNAME || 'cognodb', process.env.COGNODB_PASSWORD));
const session = driver.session();
const run = (cypher, params) => session.executeWrite(tx => tx.run(cypher, params));
try {
  await run('UNWIND $skills AS skill MERGE (s:Skill {id: skill.id}) SET s.name=skill.name, s.category=skill.category, s.description=skill.description', { skills: graphData.skills });
  await run('UNWIND $locations AS location MERGE (l:Location {id: location.id}) SET l.name=location.name, l.region=location.region', { locations: graphData.locations });
  await run('UNWIND $companies AS company MERGE (c:Company {id: company.id}) SET c.name=company.name, c.industry=company.industry, c.size=company.size, c.color=company.color, c.website=company.website, c.about=company.about', { companies: graphData.companies });
  await run(`UNWIND $users AS user MERGE (u:User {id: user.id}) SET u.name=user.name, u.headline=user.headline, u.location=user.location, u.target=user.target
    WITH u, user UNWIND user.skills AS userSkill MATCH (skill:Skill {id: userSkill.id})
    MERGE (u)-[relationship:HAS_SKILL]->(skill) SET relationship.proficiency=userSkill.proficiency`, { users: graphData.users });
  await run(`UNWIND $jobs AS job MERGE (j:Job {id: job.id}) SET j.title=job.title, j.location=job.location, j.workMode=job.workMode, j.experience=job.experience, j.salary=job.salary, j.description=job.description
    WITH j, job MATCH (company:Company {id: job.companyId}) MERGE (company)-[:OFFERS]->(j)
    WITH j, job MATCH (location:Location {id: job.locationId}) MERGE (j)-[:LOCATED_IN]->(location)
    WITH j, job UNWIND job.requirements AS required MATCH (skill:Skill {id: required.id})
    MERGE (j)-[relationship:REQUIRES]->(skill) SET relationship.weight=required.weight`, { jobs: graphData.jobs });
  await run(`UNWIND $edges AS edge MATCH (from:Skill {id: edge.from}), (to:Skill {id: edge.to}) MERGE (from)-[:PREREQUISITE_FOR]->(to)`, { edges: graphData.skillEdges });
  await run(`UNWIND $edges AS edge MATCH (from:Skill {id: edge.from}), (to:Skill {id: edge.to}) MERGE (from)-[:RELATED_TO]->(to) MERGE (to)-[:RELATED_TO]->(from)`, { edges: graphData.relatedSkills });
  console.log(`Seeded CognoDB: ${graphData.users.length} users, ${graphData.jobs.length} jobs, ${graphData.skills.length} skills, ${graphData.companies.length} companies, ${graphData.locations.length} locations.`);
} finally { await session.close(); await driver.close(); }
