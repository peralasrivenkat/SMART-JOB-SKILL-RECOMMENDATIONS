// $userId is supplied through the Neo4j driver parameter map.
MATCH (u:User {id: $userId})-[:HAS_SKILL]->(ownedSkill:Skill)
WITH collect(ownedSkill.id) AS ownedSkillIds
MATCH (company:Company)-[:OFFERS]->(job:Job)-[requirement:REQUIRES]->(skill:Skill)
WITH job, company, requirement, skill, skill.id IN ownedSkillIds AS isOwned
WITH job, company,
  sum(requirement.weight) AS totalWeight,
  sum(CASE WHEN isOwned THEN requirement.weight ELSE 0 END) AS matchedWeight,
  collect(CASE WHEN isOwned THEN null ELSE skill.name END) AS missingSkills
RETURN job.title, company.name,
  toInteger(round(100.0 * matchedWeight / totalWeight)) AS matchPercent,
  missingSkills
ORDER BY matchPercent DESC
