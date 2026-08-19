import * as service from '../services/graph-service.mjs';

function failure(res, error) {
  res.status(503).json({ message: 'CognoDB query failed. Check connection details and try again.', detail: error.message });
}
function sendGraphItem(res, action) {
  action().then(data => data ? res.json(data) : res.status(404).json({ message: 'The requested graph item was not found.' })).catch(error => failure(res, error));
}
function requireQuery(res, query, fields) {
  const missing = fields.filter(field => !query[field]);
  if (!missing.length) return false;
  res.status(400).json({ message: `${missing.join(' and ')} ${missing.length === 1 ? 'is' : 'are'} required.` });
  return true;
}

export const graphController = {
  health: async (_req, res) => { const status = await service.health(); res.status(status.status === 'unavailable' ? 503 : 200).json(status); },
  overview: (req, res) => sendGraphItem(res, () => service.overview(req.query.userId || 'srivenkat')),
  listUsers: (_req, res) => sendGraphItem(res, service.listUsers),
  createUser: (req, res) => service.createUser(req.body)
    .then(user => res.status(201).json(user))
    .catch(error => error.message.startsWith('Registration:') ? res.status(400).json({ message: error.message.replace('Registration: ', '') }) : failure(res, error)),
  profile: (req, res) => sendGraphItem(res, () => service.profile(req.params.userId)),
  saveSkill: (req, res) => !req.body.skillId
    ? res.status(400).json({ message: 'skillId is required.' })
    : sendGraphItem(res, () => service.saveUserSkill(req.params.userId, req.body.skillId, req.body.proficiency)),
  recommendations: (req, res) => requireQuery(res, req.query, ['userId']) || sendGraphItem(res, () => service.recommendations(req.query.userId)),
  job: (req, res) => requireQuery(res, req.query, ['userId']) || sendGraphItem(res, () => service.job(req.query.userId, req.params.jobId)),
  company: (req, res) => sendGraphItem(res, () => service.company(req.params.companyId)),
  skills: (_req, res) => sendGraphItem(res, service.skills),
  skill: (req, res) => sendGraphItem(res, () => service.skill(req.params.skillId)),
  learningPath: (req, res) => requireQuery(res, req.query, ['userId', 'jobId']) || sendGraphItem(res, () => service.learningPath(req.query.userId, req.query.jobId)),
  graphContext: (req, res) => requireQuery(res, req.query, ['userId', 'jobId']) || sendGraphItem(res, () => service.graphContext(req.query.userId, req.query.jobId)),
  graph: (req, res) => requireQuery(res, req.query, ['userId', 'jobId']) || sendGraphItem(res, () => service.explorerGraph(req.query.userId, req.query.jobId)),
  model: (_req, res) => res.json({ nodes: ['User', 'Skill', 'Job', 'Company', 'Location'], relationships: ['HAS_SKILL', 'REQUIRES', 'OFFERS', 'LOCATED_IN', 'RELATED_TO', 'PREREQUISITE_FOR'] })
};
