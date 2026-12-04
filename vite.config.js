import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
    define: {
      'import.meta.env.APPWRITE_PROJECT_ID': JSON.stringify(env.APPWRITE_PROJECT_ID),
      'import.meta.env.APPWRITE_DATABASE_ID': JSON.stringify(env.APPWRITE_DATABASE_ID),
      'import.meta.env.APPWRITE_COLLECTION_ID': JSON.stringify(env.APPWRITE_COLLECTION_ID),
    },
  }
})
