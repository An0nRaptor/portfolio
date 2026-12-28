import { execSync } from 'node:child_process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Tags each build for Pulse (index.html), so its charts can mark deploys.
process.env.VITE_RELEASE ||= (() => {
  try {
    return execSync('git rev-parse --short HEAD').toString().trim()
  } catch {
    return 'dev'
  }
})()

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Two pages: the site itself and the FlowSpace case study.
  build: { rollupOptions: { input: ['index.html', 'flowspace/index.html'] } },
})
