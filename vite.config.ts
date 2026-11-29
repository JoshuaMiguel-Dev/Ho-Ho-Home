import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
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
  plugins: [react(), tailwindcss(), htmlAppTitlePlugin()],
});
