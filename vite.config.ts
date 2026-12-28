import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: '127.0.0.1', // Binds to IPv4 so Nginx (127.0.0.1:5000) can connect
    port: 5000,
    allowedHosts: ['host.laoye-frontend.ca'], // Prevents Vite from blocking the custom domain
  },
  plugins: [
    react(),
    federation({
      name: 'micro-frontend',
      remotes: {
        advertise_app: {
          type: 'var',
          name: 'advertise_app',
          entry: 'https://react.laoye-frontend.ca/ads/remoteEntry.js',
        },
        next_js_app: {
          type: 'module',
          name: 'next_js_app',
          entry: 'https://nextjs.laoye-frontend.ca/remoteEntry.js',
        },
        drones_app: {
          type: 'module',
          name: 'drones_app',
          entry: 'https://drones.laoye-frontend.ca/remoteEntry.js',
        },
      },
      shared: {
        react: { singleton: true, requiredVersion: '^19.3.1' },
        'react/': { singleton: true, requiredVersion: false },
        'react-dom': { singleton: true, requiredVersion: '^19.3.1' },
        'react-dom/': { singleton: true, requiredVersion: false },
      },
    })
  ],
})
