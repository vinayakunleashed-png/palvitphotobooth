import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// SEO 301 Redirects preserving legacy WordPress URLs onto the single-page anchors
const LEGACY_REDIRECTS: Record<string, string> = {
  '/about-us': '/#why-us',
  '/about-us/': '/#why-us',
  '/about-page': '/#why-us',
  '/about-page/': '/#why-us',
  '/about': '/#why-us',
  '/services-page': '/#services',
  '/services-page/': '/#services',
  '/services': '/#services',
  '/events-we-cater': '/#services',
  '/events-we-cater/': '/#services',
  '/events-gallery': '/#gallery',
  '/events-gallery/': '/#gallery',
  '/gallery': '/#gallery',
  '/contact-us-2': '/#contact',
  '/contact-us-2/': '/#contact',
  '/contact': '/#contact',
  '/home-page-1': '/',
  '/home-page-1/': '/',
  '/gallery/live-steaming-of-events': '/#gallery',
  '/gallery/live-steaming-of-events/': '/#gallery',
  '/gallery/digital-mosiac': '/#gallery',
  '/gallery/digital-mosiac/': '/#gallery',
};

app.use((req, res, next) => {
  if (req.method === 'GET' && LEGACY_REDIRECTS[req.path]) {
    res.redirect(301, LEGACY_REDIRECTS[req.path]);
    return;
  }
  next();
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  app.use(
    '/images',
    express.static(path.resolve(__dirname, 'public/images'), {
      maxAge: '365d',
      immutable: true,
    }),
  );

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(
      '/assets',
      express.static(path.join(distPath, 'assets'), {
        maxAge: '365d',
        immutable: true,
      }),
    );
    app.use(express.static(distPath, { maxAge: '1h' }));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Palvit Photobooth server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
