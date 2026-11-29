import type { IncomingMessage, ServerResponse } from 'http';
import { createApp } from './app.js';

const app = createApp();

export default function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.url === '/api/index' || req.url === '/api/index.mjs' || req.url === '/api/index.ts') {
    req.url = '/api/health';
  }
  return app(req as Parameters<typeof app>[0], res as Parameters<typeof app>[1]);
}
