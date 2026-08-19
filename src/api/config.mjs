import 'dotenv/config';
import dns from 'node:dns';
import neo4j from 'neo4j-driver';

// CognoDB exposes both IPv4 and IPv6 DNS records. Some Windows networks route
// the IPv6 record unreliably, so prefer IPv4 before the Bolt driver connects.
dns.setDefaultResultOrder('ipv4first');

const hasCredentials = Boolean(process.env.COGNODB_URI && process.env.COGNODB_USERNAME && process.env.COGNODB_PASSWORD);
export const databaseMode = process.env.DEMO_MODE === 'true' || !hasCredentials ? 'demo' : 'live';
export const driver = databaseMode === 'live'
  ? neo4j.driver(process.env.COGNODB_URI, neo4j.auth.basic(process.env.COGNODB_USERNAME, process.env.COGNODB_PASSWORD))
  : null;

export async function read(cypher, params = {}) {
  if (!driver) throw new Error('CognoDB is not configured. Set COGNODB_PASSWORD and DEMO_MODE=false in your local .env file.');
  const session = driver.session({ defaultAccessMode: neo4j.session.READ });
  try { return await session.run(cypher, params); } finally { await session.close(); }
}

export async function write(cypher, params = {}) {
  if (!driver) throw new Error('CognoDB is not configured. Set COGNODB_PASSWORD and DEMO_MODE=false in your local .env file.');
  const session = driver.session({ defaultAccessMode: neo4j.session.WRITE });
  try { return await session.executeWrite(tx => tx.run(cypher, params)); } finally { await session.close(); }
}

export function recordToObject(record) {
  return Object.fromEntries(record.keys.map(key => [key, neo4j.isInt(record.get(key)) ? record.get(key).toNumber() : record.get(key)]));
}
