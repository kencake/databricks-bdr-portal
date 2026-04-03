import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Change this to match your GitHub repo name: /YOUR-REPO-NAME/
export default defineConfig({
  plugins: [react()],
  base: '/databricks-bdr-portal/',
})
