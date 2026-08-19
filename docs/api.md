# API reference

All endpoints return JSON. When CognoDB is unavailable, routes return `503` with a safe, actionable message.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Reports `demo`, `connected`, or `unavailable`. |
| GET | `/api/overview?userId=srivenkat` | Graph counts and the user's top match. |
| GET | `/api/users` | Candidate profiles. |
| POST | `/api/users` | Registers a candidate and their initial skills. Body: `{ "name", "headline", "location", "target", "skills": [{ "id", "proficiency" }] }`. |
| GET | `/api/users/:userId` | A user and `HAS_SKILL` proficiency. |
| POST | `/api/users/:userId/skills` | Creates or updates a skill. Body: `{ "skillId": "spring", "proficiency": 70 }`. |
| GET | `/api/recommendations?userId=srivenkat` | Ranked, explainable matches. |
| GET | `/api/jobs/:jobId?userId=srivenkat` | Detailed role with user-specific match data. |
| GET | `/api/companies/:companyId` | Company profile and offered jobs. |
| GET | `/api/skills` | Skill catalogue with graph link counts. |
| GET | `/api/skills/:skillId` | Related skills, unlocks, and linked jobs. |
| GET | `/api/learning-path?userId=srivenkat&jobId=backend-wexa` | Multi-hop prerequisite routes. |
| GET | `/api/graph?userId=srivenkat&jobId=backend-wexa` | Nodes and links for Graph Explorer. |
