# Architecture

SkillBridge uses a deliberately small full-stack architecture that is easy to walk through in an interview.

```mermaid
flowchart LR
  R[React + Vite UI] -->|REST /api| E[Express routes]
  E --> C[Controllers]
  C --> S[Graph service]
  S --> Q[Parameterized Cypher query modules]
  Q --> D[Official Neo4j JavaScript Driver]
  D --> C[CognoDB via Bolt]
```

| Layer | Responsibility |
| --- | --- |
| `src/main.jsx` | Five-section React UI, state, loading/error/empty states, and interactive graph SVG. |
| `src/registration-modal.jsx` | New-candidate onboarding form that collects profile fields and initial skills. |
| `src/api/routes.mjs` | Thin REST route-to-controller mapping. |
| `src/api/controllers/graph-controller.mjs` | Request validation, response status codes, and error shaping. |
| `src/api/services/graph-service.mjs` | Recommendations, skill saves, learning paths, and graph composition. |
| `src/api/queries.mjs` | Named parameterized read queries, separate from HTTP concerns. |
| `src/api/config.mjs` | Environment-only credentials, official driver, and read/write helpers. |
| `scripts/seed.mjs` | Idempotent parameterized graph loader. |

The Profile screen posts `{ skillId, proficiency }` to `POST /api/users/:userId/skills`. In live mode this executes a parameterized `MERGE` for a `HAS_SKILL` relationship, making SkillBridge a true read/write graph application.

The Dashboard's **Register candidate** action posts a profile and initial skills to `POST /api/users`. The service creates a new `User` node and parameterized `HAS_SKILL` relationships, then the UI selects that new candidate and loads their live recommendations.
