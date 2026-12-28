import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react-swc'

// Baffao has to be on the same origin as the SPA: the dev server forwards its endpoints.
// The object form keeps the Host header of the dev server.
const proxy = { '/baffao': { target: 'http://localhost:4010' } }

export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: { port: 5173, strictPort: true, proxy },
  // The Content Security Policy of Baffao blocks `data:` URLs: keep every asset in its own file.
  build: { assetsInlineLimit: 0 },
})
