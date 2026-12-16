import type { APIRoute } from 'astro'
import { BASE } from '@/config'

export const GET: APIRoute = ({ site }) => {
	const home = new URL(BASE, site)
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${home.href}</loc></url>
</urlset>
`
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } })
}
