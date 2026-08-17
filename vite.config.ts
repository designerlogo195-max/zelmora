import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          admin: path.resolve(__dirname, 'admin.html'),
          adminLogin: path.resolve(__dirname, 'admin-login.html'),
          zara: path.resolve(__dirname, 'zara.html'),
          ayesha: path.resolve(__dirname, 'ayesha.html'),
          maria: path.resolve(__dirname, 'maria.html'),
          sana: path.resolve(__dirname, 'sana.html'),
          kayseria: path.resolve(__dirname, 'kayseria.html'),
          khaadi: path.resolve(__dirname, 'khaadi.html'),
          noor: path.resolve(__dirname, 'noor.html'),
          bareeze: path.resolve(__dirname, 'bareeze.html'),
        },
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
