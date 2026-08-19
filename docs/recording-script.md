# Two-minute recording script

Use this as a concise screen-recording outline for the WEXA submission. Record the deployed application, not this document.

1. **0:00–0:15 — Context**
   Open SkillBridge and state: “This is a graph-powered job and skill recommendation application backed by CognoDB.” Point out the **Live CognoDB** indicator.

2. **0:15–0:45 — Explainable recommendations**
   Select **Perala Srivenkat** from **Active candidate**. Open **Jobs**, then select **Backend Developer**. Point out the weighted match score, matched skills, and missing skills.

3. **0:45–1:15 — Graph-native traversal**
   In the job details, show the multi-hop routes. Explain the Docker route: `Node.js → REST APIs → Microservices → Docker`. This is the variable-length Cypher traversal that would be awkward to maintain with relational joins.

4. **1:15–1:40 — Explore the graph**
   Open **Graph Explorer**. Click a skill gap and the Wexa AI company node. Explain the `HAS_SKILL`, `REQUIRES`, `OFFERS`, and `LOCATED_IN` relationships.

5. **1:40–2:00 — Live graph write**
   Open **Profile**, select a skill and a proficiency, and save it. Explain that this sends a parameterized request which `MERGE`s a `HAS_SKILL` relationship in CognoDB. Do not change data if you want to preserve the screenshots; the feature can be shown without submitting the form.

Close by showing the GitHub README's data model and setup section.
