import app, { init } from '../server/server.js';

export default async function handler(req, res) {
  await init();
  return app(req, res);
}
