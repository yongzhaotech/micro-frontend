# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

### nginx:

# 1. Build your Next.js app
npm run build

# 2. Install PM2 globally and start Next.js on localhost:3000
npm install -g pm2
pm2 start npm --name "nextjs-project" -- start -- -H 127.0.0.1 -p 3001

# 3. Save process list for server reboots
pm2 save
pm2 startup

#####
1. Delete the errored PM2 processes:bash
pm2 delete all
Use code with caution.
2. Start Next.js directly using its JS binary (make sure you are inside ~/codes/apps/nextjs-project):bash
pm2 start ./node_modules/next/dist/bin/next --name "nextjs-project" -- start -H 127.0.0.1 -p 3001

#####
cd C:\nginx

# Test configuration for syntax errors
.\nginx.exe -t

# Start Nginx (runs in the background)
start .\nginx.exe

# Reload after editing nginx.conf
.\nginx.exe -s reload

# Stop Nginx cleanly
.\nginx.exe -s quit


# Verify Nginx is Running
tasklist | grep -i nginx

# cd C:\nginx-1.31.10\conf
<!-- mkcert localhost nextjs.laoye-frontend.ca auth.laoye-frontend.ca react.laoye-frontend.ca 127.0.0.1 -->
mkcert -cert-file nextjs.laoye-frontend.ca+3.pem -key-file nextjs.laoye-frontend.ca+3-key.pem localhost "*.laoye-frontend.ca" nextjs.laoye-frontend.ca auth.laoye-frontend.ca react.laoye-frontend.ca host.laoye-frontend.ca 127.0.0.1


### PM2 and Nginx to auto-start on Windows boot
    - Install NSSM (run in Windows Command Prompt cmd.exe or PowerShell):
    winget install NSSM.NSSM
    - Stop your manually running Nginx instance so the new service can bind to ports 80 and 443 cleanly:
    taskkill /F /IM nginx.exe
    - Register and start the Nginx Windows Service (in Administrator Command Prompt / PowerShell):
    nssm install NginxService "C:\nginx-1.31.10\nginx.exe"
    nssm set NginxService AppDirectory "C:\nginx-1.31.10"
    nssm set NginxService Start SERVICE_AUTO_START
    nssm start NginxService
    - Verify it's running
    nssm status NginxService
    - nssm restart NginxService from an Admin terminal whenever nginx.conf is editted

### Auto-Start PM2 & Node Apps on Windows Boot
    - pm2 start ./node_modules/vinext/dist/cli.js --name "nextjs-project" -- start -H 127.0.0.1 -p 3001
    - Verify Next.js app (and Express/React apps, if managed by PM2) are online, port 3001
    pm2 status
    - Snapshot the running process list so PM2 knows what to restore on boot
    pm2 save

    - Install pm2-windows-startup to register PM2 on boot: Open Windows Command Prompt (cmd.exe) or PowerShell and run
    npm install -g pm2-windows-startup
    pm2-startup install

### Add Express Auth Server (Port 88) to PM2
    - npm run build
    - pm2 start ./dist/service.js --name "auth-server"

### Add React App (esaleshome) (port 3000) to PM2
    - npm run build
    # Install 'serve' globally if not yet
    - npm install -g serve
    - 
    npm run build
    pm2 delete react-app
    pm2 start "$(npm root -g)/serve/build/main.js" --name "react-app" -- -s build -l 3000

## Add React App (micro-fronted) (port 5000) to PM2
    - npm run build
    pm2 start "$(npm root -g)/serve/build/main.js" --name "micro-frontend" -- -s dist -l 5000

## Add tactical-map (port 4500) to PM2
    - npm run build
    pm2 start "$(npm root -g)/serve/build/main.js" --name "drone-app" -- -s dist -l 4500

## nginx changes, run these 3 commands
- powershell
taskkill /F /IM nginx.exe
nssm start NginxService
Get-Process nginx