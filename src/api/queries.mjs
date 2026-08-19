export const queries = {
  users: `MATCH (u:User) RETURN u.id AS id, u.name AS name, u.headline AS headline, u.location AS location, u.target AS target ORDER BY u.name`,
  jobTitle: `MATCH (job:Job {id: $jobId}) RETURN job.title AS title`,
  profile: `MATCH (u:User {id: $userId})
    OPTIONAL MATCH (u)-[has:HAS_SKILL]->(skill:Skill)
    RETURN u.id AS id, u.name AS name, u.headline AS headline, u.location AS location, u.target AS target,
      collect({id: skill.id, name: skill.name, proficiency: has.proficiency, category: skill.category}) AS skills`,
  recommendations: `MATCH (u:User {id: $userId})-[:HAS_SKILL]->(ownedSkill:Skill)
    WITH u, collect(ownedSkill.id) AS ownedSkillIds
    MATCH (company:Company)-[:OFFERS]->(job:Job)-[requirement:REQUIRES]->(skill:Skill)
    WITH job, company, requirement, skill, skill.id IN ownedSkillIds AS isOwned
    WITH job, company, sum(requirement.weight) AS totalWeight,
      sum(CASE WHEN isOwned THEN requirement.weight ELSE 0 END) AS matchedWeight,
      collect(CASE WHEN isOwned THEN null ELSE skill.name END) AS missingSkills,
      collect(CASE WHEN isOwned THEN skill.name ELSE null END) AS matchedSkills,
      count(skill) AS totalRequirements
    RETURN job.id AS id, job.title AS title, job.location AS location, job.workMode AS workMode,
      job.experience AS experience, job.salary AS salary, job.description AS description,
      {id: company.id, name: company.name, industry: company.industry, size: company.size, color: company.color} AS company,
      toInteger(round(100.0 * matchedWeight / totalWeight)) AS matchPercent, missingSkills, matchedSkills, totalRequirements
    ORDER BY matchPercent DESC, job.title`,
  overview: `MATCH (job:Job) WITH count(job) AS jobs
    MATCH (skill:Skill) WITH jobs, count(skill) AS skills
    MATCH (company:Company) WITH jobs, skills, count(company) AS companies
    MATCH (location:Location) RETURN jobs, skills, companies, count(location) AS locations`,
  job: `MATCH (company:Company)-[:OFFERS]->(job:Job {id: $jobId})
    OPTIONAL MATCH (job)-[:LOCATED_IN]->(location:Location)
    WITH company, job, location
    MATCH (job)-[requirement:REQUIRES]->(skill:Skill)
    RETURN job.id AS id, job.title AS title, job.location AS location, job.workMode AS workMode, job.experience AS experience,
      job.salary AS salary, job.description AS description,
      {id: company.id, name: company.name, industry: company.industry, size: company.size, color: company.color, website: company.website, about: company.about} AS company,
      {id: location.id, name: location.name, region: location.region} AS locationNode,
      collect({id: skill.id, name: skill.name, category: skill.category, weight: requirement.weight}) AS requirements`,
  company: `MATCH (company:Company {id: $companyId})
    OPTIONAL MATCH (company)-[:OFFERS]->(job:Job)
    RETURN company.id AS id, company.name AS name, company.industry AS industry, company.size AS size, company.color AS color,
      company.website AS website, company.about AS about,
      collect({id: job.id, title: job.title, location: job.location, workMode: job.workMode, experience: job.experience, salary: job.salary}) AS jobs`,
  skills: `MATCH (skill:Skill)
    OPTIONAL MATCH (user:User)-[:HAS_SKILL]->(skill)
    WITH skill, count(DISTINCT user) AS candidateCount
    OPTIONAL MATCH (job:Job)-[:REQUIRES]->(skill)
    WITH skill, candidateCount, count(DISTINCT job) AS jobCount
    OPTIONAL MATCH (skill)-[:RELATED_TO]-(related:Skill)
    RETURN skill.id AS id, skill.name AS name, skill.category AS category, skill.description AS description,
      candidateCount, jobCount, count(DISTINCT related) AS relatedCount
    ORDER BY jobCount DESC, name`,
  skill: `MATCH (skill:Skill {id: $skillId})
    OPTIONAL MATCH (skill)-[:RELATED_TO]-(related:Skill)
    WITH skill, collect(DISTINCT {id: related.id, name: related.name}) AS related
    OPTIONAL MATCH (skill)-[:PREREQUISITE_FOR]->(unlocked:Skill)
    WITH skill, related, collect(DISTINCT {id: unlocked.id, name: unlocked.name}) AS unlocks
    OPTIONAL MATCH (company:Company)-[:OFFERS]->(job:Job)-[:REQUIRES]->(skill)
    RETURN skill.id AS id, skill.name AS name, skill.category AS category, skill.description AS description,
      related, unlocks, collect(DISTINCT {id: job.id, title: job.title, company: company.name}) AS jobs`,
  learningPath: `MATCH (u:User {id: $userId})-[:HAS_SKILL]->(ownedSkill:Skill)
    WITH collect(ownedSkill.id) AS ownedSkillIds
    MATCH (job:Job {id: $jobId})
    MATCH (job)-[:REQUIRES]->(missing:Skill)
    WHERE NOT missing.id IN ownedSkillIds
    UNWIND ownedSkillIds AS startingSkillId
    MATCH (starting:Skill {id: startingSkillId})
    MATCH route = shortestPath((starting)-[:PREREQUISITE_FOR*1..5]->(missing))
    WITH missing, route ORDER BY length(route) ASC
    WITH missing, collect([node IN nodes(route) | node.name])[0] AS steps
    RETURN missing.name AS target, steps`,
  saveUserSkill: `MATCH (user:User {id: $userId}), (skill:Skill {id: $skillId})
    MERGE (user)-[relationship:HAS_SKILL]->(skill)
    SET relationship.proficiency = $proficiency`,
  createUser: `CREATE (user:User {id: $id, name: $name, headline: $headline, location: $location, target: $target})
    WITH user
    UNWIND $skills AS suppliedSkill
    MATCH (skill:Skill {id: suppliedSkill.id})
    MERGE (user)-[relationship:HAS_SKILL]->(skill)
    SET relationship.proficiency = suppliedSkill.proficiency
    RETURN user.id AS id`
};
