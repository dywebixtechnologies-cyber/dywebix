import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {pages, sitemap} from './studio-render';

function studioPages(): Plugin {
  return {
    name: 'dywebix-static-pages',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url || '/').split('?')[0];
        if (!/^\/(services|case-studies)(\/|$)|^\/sitemap\.xml$/.test(path)) return next();
        const routes = pages();
        const xml = path === '/sitemap.xml';
        const body = xml ? sitemap([...routes.keys()]) : routes.get(path.endsWith('/') ? path : path + '/');
        if (!body) return next();
        res.setHeader('Content-Type', (xml ? 'application/xml' : 'text/html') + '; charset=utf-8');
        res.end(body);
      });
    },
    generateBundle() {
      const routes = pages();
      for (const [path, source] of routes) {
        this.emitFile({type: 'asset', fileName: path.slice(1) + 'index.html', source});
      }
      this.emitFile({type: 'asset', fileName: 'sitemap.xml', source: sitemap([...routes.keys()])});
    },
  };
}

export default defineConfig(() => {
  console.log('BUILD-TIME ENV CHECK:', {
    VITE_FIREBASE_API_KEY: process.env.VITE_FIREBASE_API_KEY ? 'FOUND' : 'MISSING',
    VITE_FIREBASE_PROJECT_ID: process.env.VITE_FIREBASE_PROJECT_ID ? 'FOUND' : 'MISSING',
    VITE_FIREBASE_AUTH_DOMAIN: process.env.VITE_FIREBASE_AUTH_DOMAIN ? 'FOUND' : 'MISSING',
  });
  return {
    plugins: [react(), tailwindcss(), studioPages()],
    // Treat .glb 3D models as static assets (used by the Lanyard component).
    assetsInclude: ['**/*.glb'],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
