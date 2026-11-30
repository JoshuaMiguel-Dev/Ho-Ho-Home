import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { appName } from './src/config/app.ts';

function htmlAppTitlePlugin(): Plugin {
  return {
    name: 'ho-ho-home-html-title',
    transformIndexHtml(html) {
      return html.replace(/%APP_NAME%/g, appName);
    },
  };
}

export default defineConfig({
  build: {
    assetsInlineLimit: 0,
  },
  plugins: [
    react(),
    tailwindcss(),
    htmlAppTitlePlugin(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: [
        'icon-512.svg',
        'icon-maskable-512.svg',
        'icon-192.png',
        'icon-512.png',
        'icon-maskable-512.png',
        'apple-touch-icon.png',
      ],
      manifest: {
        name: appName,
        short_name: appName,
        description: 'A cozy Christmas home and advent calendar for friends.',
        theme_color: '#1F4D3A',
        background_color: '#FFF8EC',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: '/icon-512.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'any',
          },
          {
            src: '/icon-maskable-512.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,woff}'],
        navigateFallback: '/index.html',
      },
    }),
  ],
});
