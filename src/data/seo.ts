// the page's title, description and JSON-LD, built from the same data the page renders
import { APP_URL } from '@/config'
import { faq } from './content'
import { release } from './release'

// the image shared links show, a file in public/
export const OG_IMAGE = 'og.png'

export const TITLE = 'Resume Generator: free desktop resume builder with AI agents'
export const DESCRIPTION =
	'Free, open source resume and CV builder for macOS, Windows and Linux. Your AI agent edits it over MCP, you approve each change. ATS-friendly PDF export.'

// the JSON-LD graph of the home page: the site, the app and the FAQ
export function structuredData(home: URL, image: URL): object {
	const author = {
		'@type': 'Person',
		name: 'nikitekirsha',
		url: 'https://github.com/nikitekirsha'
	}
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': `${home.href}#website`,
				name: 'Resume Generator',
				url: home.href,
				description: DESCRIPTION,
				inLanguage: 'en'
			},
			{
				'@type': 'SoftwareApplication',
				'@id': `${home.href}#app`,
				name: 'Resume Generator',
				description: DESCRIPTION,
				url: home.href,
				image: image.href,
				operatingSystem: 'macOS 12 or later, Windows 10 or later, Linux x86_64',
				applicationCategory: 'BusinessApplication',
				softwareVersion: release.version,
				downloadUrl: Object.values(release.assets).map((asset) => asset.url),
				releaseNotes: release.url,
				license: 'https://opensource.org/licenses/MIT',
				isAccessibleForFree: true,
				offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
				author,
				sameAs: APP_URL
			},
			{
				'@type': 'FAQPage',
				'@id': `${home.href}#faq`,
				mainEntity: faq.map((item) => ({
					'@type': 'Question',
					name: item.question,
					acceptedAnswer: { '@type': 'Answer', text: item.answer }
				}))
			}
		]
	}
}

// JSON for a `<script type="application/ld+json">`, safe to place in HTML
export function jsonForHtml(value: object): string {
	return JSON.stringify(value).replace(/</g, '\\u003c')
}
