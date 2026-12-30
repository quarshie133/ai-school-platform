import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({ plugins: [react()],
  // Older phones ignore newer CSS such as @media (width<=700px), and then show no phone layout.
  build: { target: ['es2020', 'safari14', 'ios14', 'chrome87'], cssTarget: ['safari14', 'ios14', 'chrome87'] } })
