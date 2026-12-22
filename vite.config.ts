import { defineConfig, loadEnv, runnerImport, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Serves the enquiry endpoint during `npm run dev` and `npm run preview`. */
function enquiryEndpoint(): Plugin {
  type Middlewares = import('vite').ViteDevServer['middlewares']
  const mount = (middlewares: Middlewares) =>
    void middlewares.use('/api/enquiry', async (req, res) => {
      const chunks: Buffer[] = []
      for await (const chunk of req) chunks.push(chunk as Buffer)
      const { module } = await runnerImport<typeof import('./server/enquiry')>('./server/enquiry.ts')
      const response = await module.handleEnquiry(
        new Request('http://localhost/api/enquiry', {
          method: req.method,
          headers: { 'content-type': req.headers['content-type'] ?? '' },
          body: req.method === 'POST' ? Buffer.concat(chunks) : undefined,
        }),
      )
      res.statusCode = response.status
      res.setHeader('content-type', 'application/json')
      res.end(await response.text())
    })
  return {
    name: 'enquiry-endpoint',
    configureServer: (server) => mount(server.middlewares),
    configurePreviewServer: (server) => mount(server.middlewares),
  }
}

export default defineConfig(({ mode, isPreview }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ['RESEND_', 'ENQUIRY_', 'SITE_']))
  return {
    // Preview behaves like static hosting: one file per page and a real 404
    appType: isPreview ? 'mpa' : 'spa',
    plugins: [react(), tailwindcss(), enquiryEndpoint()],
    build: { manifest: true, assetsInlineLimit: 0 },
  }
})
