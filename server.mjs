import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import api from './src/api/routes.mjs';
import { databaseMode, driver } from './src/api/config.mjs';

const app = express();
const port = Number(process.env.PORT || 3000);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json());
app.use('/api', api);
app.use(express.static(path.join(__dirname, 'dist')));
app.get('/{*splat}', (_req, res) => res.sendFile(path.join(__dirname, 'dist', 'index.html')));
app.listen(port, () => console.log(`SkillBridge API listening on http://localhost:${port} (${databaseMode === 'demo' ? 'demo graph' : 'CognoDB'})`));
process.on('SIGINT', async () => { await driver?.close(); process.exit(0); });
