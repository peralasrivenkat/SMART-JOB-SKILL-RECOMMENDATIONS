# Deployment checklist (Render)

The project is ready for Render as a single Node web service. The React application is built into `dist/`; Express serves it and the API from the same origin, so no CORS configuration is needed.

## Before deploying

1. Run `npm.cmd run check` in PowerShell.
2. Confirm local health is live at `http://localhost:3000/api/health`.
3. Confirm `.env` appears in `.gitignore` and is not listed by `git status`.
4. Keep the CognoDB instance running. The seed is already idempotent, so it is safe to run once more if needed.

## Render setup

1. Push the repository to GitHub.
2. In [Render](https://render.com/), create **New → Blueprint** and connect the repository.
3. Render reads `render.yaml`; accept the proposed Node web service.
4. Add these values under the service Environment tab:

   - `COGNODB_URI` — the `bolt+s://...` URI from CognoDB Cloud
   - `COGNODB_USERNAME` — normally `cognodb`
   - `COGNODB_PASSWORD` — the generated instance password
   - `DEMO_MODE` — `false`

   Never paste these into the README, GitHub, screen recording, or source files.

5. Deploy. Render runs `npm install && npm run build`, then `npm start`.
6. Open `https://YOUR-RENDER-URL/api/health`. Expected result:

   ```json
   { "status": "connected", "message": "Live CognoDB graph connected." }
   ```

7. Open the root URL and test candidate selection, job details, the Docker learning path, Graph Explorer, and Profile's skill update.

## If the service starts in demo mode

The status means one or more CognoDB environment variables were absent or `DEMO_MODE=true`. Correct the environment values, then redeploy. Do not add credentials to Git to solve this.
