import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Standalone application pages. Each name is a folder at the repo root containing its own
// index.html, and is served at /<name>/. Add the name of any new application here.
const APPS = ['bazaar-bulletin']

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        ...Object.fromEntries(APPS.map((name) => [name, page(`./${name}/index.html`)])),
      },
    },
  },
})
