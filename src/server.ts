import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import { writeFileSync } from 'node:fs';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
app.use(express.json());

// Return a clean JSON 400 for malformed JSON bodies instead of the default
// HTML stack-trace page from Express's built-in error handler.
app.use(
  (err: { status?: number }, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err?.status === 400) {
      res.status(400).json({ error: 'Invalid JSON body' });
      return;
    }
    next(err);
  },
);
// Validate the Host header against an allowlist (Angular's SSRF protection).
// Defaults cover local development; set ALLOWED_HOSTS (comma-separated hostnames)
// in production, e.g. ALLOWED_HOSTS=myapp.example.com.
const allowedHosts = process.env['ALLOWED_HOSTS']?.split(',') ?? ['localhost', '127.0.0.1'];
const angularApp = new AngularNodeAppEngine({ allowedHosts });

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

app.post('/api/save-quiz', (req, res) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    res.status(400).json({ error: 'Expected a JSON object body' });
    return;
  }

  // Write to the project root (process.cwd()), not a path derived from
  // import.meta.dirname, which differs between dev server, build, and PM2.
  const filePath = join(process.cwd(), 'quiz-results.json');

  try {
    writeFileSync(filePath, JSON.stringify(req.body, null, 2));
    res.json({ success: true, path: 'quiz-results.json' });
  } catch {
    res.status(500).json({ error: 'Failed to save results' });
  }
});

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
