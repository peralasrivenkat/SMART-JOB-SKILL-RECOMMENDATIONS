// Variable-length traversal: skills the candidate owns to requirements they lack.
MATCH (u:User {id: $userId})-[:HAS_SKILL]->(ownedSkill:Skill)
WITH collect(ownedSkill.id) AS ownedSkillIds
MATCH (job:Job {id: $jobId})
MATCH (job)-[:REQUIRES]->(missing:Skill)
WHERE NOT missing.id IN ownedSkillIds
UNWIND ownedSkillIds AS startingSkillId
MATCH (starting:Skill {id: startingSkillId})
MATCH route = shortestPath((starting)-[:PREREQUISITE_FOR*1..5]->(missing))
RETURN missing.name, [node IN nodes(route) | node.name] AS steps
