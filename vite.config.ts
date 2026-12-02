import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base './' — 相对路径，部署到 GitHub Pages 任意子路径（/仓库名/）都能正确加载资源
export default defineConfig({
  base: './',
  plugins: [react()],
})

