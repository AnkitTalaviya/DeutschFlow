import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import { readFileSync } from 'fs';

const { version: pkgVersion } = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf-8')
) as { version: string };

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const ponsApiKey = env.VITE_PONS_API_KEY;

  return {
    plugins: [react(), tailwindcss()],
    define: {
      // Expose package.json version as VITE_APP_VERSION (web fallback for App.getInfo())
      // Overridable via .env: VITE_APP_VERSION=2.4.0
      'import.meta.env.VITE_APP_VERSION': JSON.stringify(
        env.VITE_APP_VERSION || pkgVersion
      ),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify - file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Third-party dictionary sources send no CORS headers, so the browser
      // cannot call them directly. Everything goes through a same-origin path
      // here in dev; backend/src/index.ts mirrors these routes in production.
      proxy: {
        '/api/tatoeba': {
          target: env.VITE_TATOEBA_BASE_URL || 'https://tatoeba.org',
          changeOrigin: true,
          secure: true,
          rewrite: (requestPath) => requestPath.replace(/^\/api\/tatoeba/, ''),
        },
        '/api/openthesaurus': {
          target: env.VITE_OPENTHESAURUS_BASE_URL || 'https://www.openthesaurus.de',
          changeOrigin: true,
          secure: true,
          rewrite: (requestPath) => requestPath.replace(/^\/api\/openthesaurus/, ''),
        },
        ...(ponsApiKey
          ? {
              '/api/pons': {
                target: 'https://api.pons.com',
                changeOrigin: true,
                secure: true,
                rewrite: (requestPath) => requestPath.replace(/^\/api\/pons/, '/v1/dictionary'),
                configure: (proxy) => {
                  proxy.on('proxyReq', (proxyReq) => {
                    proxyReq.setHeader('X-Secret', ponsApiKey);
                  });
                },
              },
            }
          : {}),
      },
    },
  };
});
