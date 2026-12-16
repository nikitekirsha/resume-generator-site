import type { APIRoute } from 'astro'
import { BASE } from '@/config'

// lets every crawler in and points it to the sitemap
export const GET: APIRoute = ({ site }) => {
	const sitemap = new URL(`${BASE}sitemap.xml`, site)
	return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap.href}\n`, {
		headers: { 'Content-Type': 'text/plain' }
	})
}
