import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { OG_IMAGE, ROUTE_META, SITE_URL } from './src/site'

// Completa %SITE_URL% / %OG_IMAGE% en index.html y genera robots.txt y sitemap.xml con las rutas de src/site.ts.
function seo(): Plugin {
  return {
    name: 'cid-seo',
    transformIndexHtml: html => html.replaceAll('%SITE_URL%', SITE_URL).replaceAll('%OG_IMAGE%', SITE_URL + OG_IMAGE),
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      const urls = Object.keys(ROUTE_META).map(path => `  <url><loc>${SITE_URL}${path}</loc><lastmod>${today}</lastmod></url>`).join('\n')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n` })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
})
