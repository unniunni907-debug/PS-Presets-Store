import dotenv from 'dotenv';
import express from 'express';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FALLBACK_PRESETS, fetchAirtablePresets } from './lib/airtablePresets.ts';
import {
  buildImageSitemapXml,
  buildRobotsTxt,
  buildSitemapXml,
} from './lib/seoConfig.ts';
import { injectSeoIntoHtml } from './lib/ssrRenderer.ts';

dotenv.config();

function getRequestOrigin(req: express.Request): string {
  const host = req.get('x-forwarded-host') || req.get('host');
  const proto = req.get('x-forwarded-proto') || req.protocol || 'http';
  if (host) return `${proto}://${host}`;
  return process.env.APP_URL || `http://localhost:${process.env.PORT || 3000}`;
}

function getRequestCountry(req: express.Request): string {
  const raw =
    req.get('x-nf-country') ||
    req.get('cf-ipcountry') ||
    req.get('x-country-code') ||
    req.get('x-vercel-ip-country') ||
    '';
  const clean = raw.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(clean) ? clean : '';
}

async function getSafePresets() {
  try {
    const result = await fetchAirtablePresets();
    return result.presets.length > 0 ? result.presets : FALLBACK_PRESETS;
  } catch {
    return FALLBACK_PRESETS;
  }
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const port = Number(process.env.PORT || 3000);
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const isProd = process.env.NODE_ENV === 'production';

  app.get('/robots.txt', (req, res) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buildRobotsTxt(getRequestOrigin(req)));
  });

  app.get('/sitemap.xml', async (req, res) => {
    const presets = await getSafePresets();
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.send(buildSitemapXml(presets, getRequestOrigin(req)));
  });

  app.get('/image-sitemap.xml', async (req, res) => {
    const presets = await getSafePresets();
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.send(buildImageSitemapXml(presets, getRequestOrigin(req)));
  });

  app.get('/api/presets', async (_req, res) => {
    try {
      const result = await fetchAirtablePresets();
      res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
      res.json(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load presets';
      res.status(502).json({
        source: 'catalog',
        configured: true,
        error: message,
        presets: FALLBACK_PRESETS,
      });
    }
  });

  if (isProd) {
    const distDir = path.resolve(__dirname, 'dist');
    const distIndexPath = path.join(distDir, 'index.html');
    app.use(express.static(distDir, { index: false, maxAge: '1y', immutable: true }));

    app.get('*', async (req, res) => {
      const presets = await getSafePresets();
      const template = fs.readFileSync(distIndexPath, 'utf-8');
      const parsed = new URL(req.originalUrl, getRequestOrigin(req));
      const html = injectSeoIntoHtml(
        template,
        parsed.pathname,
        parsed.search,
        presets,
        getRequestOrigin(req),
        getRequestCountry(req)
      );
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(indexPath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        const presets = await getSafePresets();
        const parsed = new URL(req.originalUrl, getRequestOrigin(req));
        template = injectSeoIntoHtml(
          template,
          parsed.pathname,
          parsed.search,
          presets,
          getRequestOrigin(req),
          getRequestCountry(req)
        );
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  }

  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer();
