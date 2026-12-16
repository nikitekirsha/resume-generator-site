// @ts-check
import { defineConfig } from 'astro/config'

// the address the site is published at: `site` is its origin and `base` its path. SITE_URL
// overrides it for one build; for a custom domain change this default
const url = new URL(process.env.SITE_URL ?? 'https://nikitekirsha.github.io/resume-generator-site/')

export default defineConfig({
	site: url.origin,
	base: url.pathname,
	build: {
		assets: '_assets',
		inlineStylesheets: 'always'
	},
	devToolbar: { enabled: false }
})
