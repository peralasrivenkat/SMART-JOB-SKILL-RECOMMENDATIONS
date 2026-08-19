# SkillBridge — Smart Job & Skill Recommendation System

SkillBridge is a graph-powered career companion. A candidate selects their profile and receives ranked job recommendations, an explainable skill-match score, the skills they are missing, and a shortest learning route from skills they already have to the skills a role requires.

New candidates can register directly from the Dashboard. Registration creates a `User` node and initial `HAS_SKILL { proficiency }` relationships, then immediately loads personalised job and skill recommendations.

The application uses **CognoDB** as its graph data layer. It connects over Bolt with the official [Neo4j JavaScript driver](https://neo4j.com/docs/javascript-manual/current/). The project also includes a clear demo mode so reviewers can explore the entire interface before adding cloud credentials.

> Live CognoDB is seeded with the included dataset. The screenshots below were captured from the live application.

## Why a graph database?

Job recommendations are a relationships problem, not just a search problem. The value comes from connecting a candidate's skills to job requirements, then following skill-to-skill prerequisite paths to make a missing requirement actionable.

In a relational model, finding a path such as `Java → Spring Boot → REST APIs → Microservices → Docker` requires recursive CTEs, numerous joins, and gets difficult to evolve as route length changes. In a graph it is a direct traversal: start at a skill a user owns and follow `PREREQUISITE_FOR` relationships to a missing job requirement. Cypher makes the intent readable and supports variable-length path queries naturally.

## Data model

```mermaid
graph LR
  U[User] -->|HAS_SKILL<br/>proficiency| S[Skill]
  C[Company] -->|OFFERS| J[Job]
  J -->|REQUIRES<br/>weight| S
  J -->|LOCATED_IN| L[Location]
  S -->|RELATED_TO| S
  S -->|PREREQUISITE_FOR| S
```

| Node | Key properties | Purpose |
| --- | --- | --- |
| `User` | `id`, `name`, `headline`, `location`, `target` | Candidate whose skills are being evaluated. |
| `Skill` | `id`, `name`, `category`, `description` | Shared, reusable capability nodes. |
| `Job` | `id`, `title`, `location`, `workMode`, `experience`, `salary` | Opportunity that needs a set of skills. |
| `Company` | `id`, `name`, `industry`, `size`, `color` | Organisation that offers jobs. |
| `Location` | `id`, `name`, `region` | Location attached to an opportunity. |

| Relationship | Properties | Meaning |
| --- | --- | --- |
| `(:User)-[:HAS_SKILL]->(:Skill)` | `proficiency` (1–100) | A candidate's current capability. |
| `(:Job)-[:REQUIRES]->(:Skill)` | `weight` | A role requirement and its importance for matching. |
| `(:Company)-[:OFFERS]->(:Job)` | — | The organisation advertising a role. |
| `(:Job)-[:LOCATED_IN]->(:Location)` | — | The role's structured location. |
| `(:Skill)-[:RELATED_TO]->(:Skill)` | — | A lateral, discoverable skill association. |
| `(:Skill)-[:PREREQUISITE_FOR]->(:Skill)` | — | A directed learning dependency used by the path traversal. |

The seed graph contains 3 candidates, 16 skills, 6 jobs, 5 companies, and 4 location nodes. It is intentionally compact enough for CognoDB's free c0 instance while still supporting meaningful recommendation and learning-path queries.

## Graph queries

All Cypher is parameterised through the official driver; no application data is string-concatenated into a query.

### 1. Explainable job recommendations

The API matches a user's skills to every job's `REQUIRES` relationships, sums weighted matches, and returns matched and missing skills for the UI.

```cypher
MATCH (u:User {id: $userId})-[:HAS_SKILL]->(ownedSkill:Skill)
WITH collect(ownedSkill.id) AS ownedSkillIds
MATCH (company:Company)-[:OFFERS]->(job:Job)-[requirement:REQUIRES]->(skill:Skill)
WITH job, company, requirement, skill, skill.id IN ownedSkillIds AS isOwned
WITH job, company,
  sum(requirement.weight) AS totalWeight,
  sum(CASE WHEN isOwned THEN requirement.weight ELSE 0 END) AS matchedWeight,
  collect(CASE WHEN isOwned THEN null ELSE skill.name END) AS missingSkills
RETURN job.title, round(100.0 * matchedWeight / totalWeight) AS matchPercent, missingSkills
ORDER BY matchPercent DESC
```

### 2. Learning-path traversal (multi-hop)

This is the graph-native feature. It starts at any skill the user already owns and traverses **one to five** prerequisite relationships to a missing skill. A variable-length path is practical in Cypher but awkward to express and maintain in a relational schema.

```cypher
MATCH (u:User {id: $userId})-[:HAS_SKILL]->(ownedSkill:Skill)
WITH collect(ownedSkill.id) AS ownedSkillIds
MATCH (job:Job {id: $jobId})
MATCH (job)-[:REQUIRES]->(missing:Skill)
WHERE NOT missing.id IN ownedSkillIds
UNWIND ownedSkillIds AS startingSkillId
MATCH (starting:Skill {id: startingSkillId})
MATCH route = shortestPath((starting)-[:PREREQUISITE_FOR*1..5]->(missing))
RETURN missing.name, [node IN nodes(route) | node.name] AS steps
```

For a candidate who knows Java, this can surface the route **Java → Spring Boot → REST APIs → Microservices → Docker** toward a backend or platform role.

## Architecture

```text
React + Vite browser application (port 5173)
          │  /api proxy during development
          ▼
Express API (port 3000)
          │  official Neo4j JavaScript driver / Bolt
          ▼
CognoDB Cloud (openCypher)
```

`DEMO_MODE=true` uses the same realistic seed dataset in a local read-only adapter. It lets the UI remain useful without silently pretending to be connected to a database; the header explicitly says **DEMO GRAPH**. When CognoDB credentials are present, the application runs its Cypher queries against the live instance.

The Profile screen can also add or update a skill and proficiency. In live mode it writes a parameterised `HAS_SKILL` relationship to CognoDB, so the application demonstrates both live graph reads and application-driven graph writes.

## Run locally

### 1. Provision CognoDB

1. Create a free account at [CognoDB Cloud](https://console.cognodb.com/signup).
2. Create a free c0 instance.
3. Copy its `bolt+s://…` URI and generated password for user `cognodb`.

### 2. Configure and seed

```bash
cp .env.example .env
# Edit .env with your real CognoDB details and set DEMO_MODE=false
npm install
npm run seed
```

On Windows PowerShell, use these equivalent commands (this avoids a PowerShell execution-policy issue with `npm.ps1`):

```powershell
Copy-Item .env.example .env
npm.cmd install
npm.cmd run seed
```

### 3. Start the app

```bash
npm run dev
```

On Windows PowerShell: `npm.cmd run dev`.

Open `http://localhost:5173`. The Vite UI forwards `/api` requests to Express at port 3000.

For a production-style local run:

```bash
npm run build
npm start
```

Open `http://localhost:3000`.

### Demo mode

Leave CognoDB credentials blank or set `DEMO_MODE=true` in `.env`, then run `npm run dev`. You can still select candidates, inspect jobs, calculate matching skills, and explore multi-hop learning paths.

## API surface

| Endpoint | What it does |
| --- | --- |
| `GET /api/health` | Reports live CognoDB, demo graph, or an actionable database error. |
| `GET /api/users` | Lists candidate profiles. |
| `POST /api/users` | Creates a candidate and initial skill relationships for immediate recommendations. |
| `GET /api/users/:userId` | Returns a user and proficiency-tagged skills. |
| `GET /api/recommendations?userId=…` | Produces ranked, explainable job matches. |
| `GET /api/jobs/:jobId?userId=…` | Returns a detailed role with company, location and requirements. |
| `GET /api/companies/:companyId` | Returns a company profile and its open roles. |
| `GET /api/skills` and `GET /api/skills/:skillId` | Provides the skill catalogue and connected skill detail. |
| `POST /api/users/:userId/skills` | Creates or updates `HAS_SKILL { proficiency }` using a parameterised Cypher write. |
| `GET /api/learning-path?userId=…&jobId=…` | Performs the multi-hop prerequisite traversal. |
| `GET /api/graph?userId=…&jobId=…` | Returns nodes and links for the interactive relationship explorer. |

## Deployment

The repository includes a [`render.yaml`](render.yaml) blueprint for a Render web service.

1. Push this repository to GitHub without `.env`.
2. In Render, select **New → Blueprint** and choose the repository.
3. Set `COGNODB_URI`, `COGNODB_USERNAME`, and `COGNODB_PASSWORD` from the CognoDB Cloud instance. Keep `DEMO_MODE=false`.
4. Deploy, open `/api/health`, and verify it reports `connected`.
5. Add the public URL here before sending the submission email.

For a detailed, no-secret deployment checklist, see [deployment instructions](docs/deployment.md).

## Project structure

```text
src/
  main.jsx                    Five-section React dashboard and graph interactions
  registration-modal.jsx      New-candidate onboarding and initial-skill form
  registration.css            Onboarding modal styling
  styles.css                  Responsive dark SaaS visual system
  demo-data.mjs               Realistic seed dataset plus demo-mode graph adapter
  api/
    config.mjs                Environment-driven CognoDB connection handling
    queries.mjs               Parameterised openCypher query catalogue
    services/graph-service.mjs Graph read/write business logic
    controllers/graph-controller.mjs HTTP validation and response handling
    routes.mjs                Express HTTP API layer
scripts/
  seed.mjs                    Parameterised CognoDB graph loader
server.mjs                    Thin Express server and static application host
vite.config.js      React build and local API proxy configuration
```

## Screenshots

### Live recommendation dashboard

![Live job recommendations](<img width="1920" height="1080" alt="Screenshot 2026-08-19 230922" src="https://github.com/user-attachments/assets/b8bda6da-a314-486b-999b-1af3f890ccfc" />
)

### Multi-hop learning route

![Backend Developer learning route](<img width="1920" height="1080" alt="Screenshot 2026-08-19 230931" src="https://github.com/user-attachments/assets/b118ce54-a399-4518-b65e-69b7c4b14b38" />
)

### Interactive graph explorer

![Interactive graph explorer](<img width="1920" height="1080" alt="Screenshot 2026-08-19 230943" src="https://github.com/user-attachments/assets/4e5b7d49-163f-44c7-b50a-9a7391e525f3" />
)

## Submission checklist

- [x] Graph database model documented
- [x] Realistic seed data and included seed script
- [x] Parameterised Cypher via official driver
- [x] 2+ hop traversal and graph-native explanation
- [x] Functional responsive React application with loading, empty and error states
- [x] Environment-based credentials; `.env` is ignored
- [x] Live CognoDB seed applied: 34 nodes and 83 relationships
- [x] README screenshots captured from the live graph
- [ ] Deploy using the included `render.yaml` blueprint (or an equivalent host) and add the live URL
- [ ] Record the brief walkthrough using [the included script](docs/recording-script.md)
- [ ] Create the first local commit and push to GitHub using [the release steps](docs/submission.md)
- [ ] Email the repository and demo URL to Wexa AI

## Supporting documentation

- [Architecture](docs/architecture.md) explains the React, Express, service, query, and driver layers.
- [API reference](docs/api.md) lists every REST endpoint, including the app-driven skill write.
- [Deployment](docs/deployment.md) and [submission steps](docs/submission.md) make the final hosted hand-off repeatable.
- `queries/recommendations.cypher` and `queries/learning-path.cypher` are reviewer-friendly copies of the two core Cypher queries.
