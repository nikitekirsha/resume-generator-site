// the app's latest release and star count, read from the GitHub API once per build. When the request fails,
// a local build goes on with release-fallback.json and logs a warning
import { APP_REPOSITORY } from '@/config'
import fallback from './release-fallback.json'

// one downloadable file of a release
export interface IAsset {
	name: string
	url: string
	// size in bytes
	size: number
}

// the files the page offers, by what they are for
export type IAssetKind = 'mac' | 'winSetup' | 'winPortable' | 'linux'

// what the page needs to know about a release
export interface IRelease {
	// the version without the leading "v", as "0.6.0"
	version: string
	url: string
	stars: number
	assets: Record<IAssetKind, IAsset>
}

// how each kind of file's name ends, as the app's packaging scripts name them
const SUFFIXES: Record<IAssetKind, string> = {
	mac: '-macos.dmg',
	winSetup: '-windows-setup.exe',
	winPortable: '-windows-portable.zip',
	linux: '-linux-x86_64.AppImage'
}

interface IGitHubRelease {
	tag_name: string
	html_url: string
	assets: { name: string; browser_download_url: string; size: number }[]
}

async function github<T>(path: string): Promise<T> {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'X-GitHub-Api-Version': '2022-11-28',
		'User-Agent': 'resume-generator-site-build'
	}
	const token = process.env.GITHUB_TOKEN
	if (token) headers.Authorization = `Bearer ${token}`
	const response = await fetch(`https://api.github.com/repos/${APP_REPOSITORY}${path}`, {
		headers,
		signal: AbortSignal.timeout(15_000)
	})
	if (!response.ok) throw new Error(`GET ${path}: HTTP ${response.status}`)
	return (await response.json()) as T
}

function assetsOf(release: IGitHubRelease): Record<IAssetKind, IAsset> {
	const entries = (Object.keys(SUFFIXES) as IAssetKind[]).map((kind) => {
		const asset = release.assets.find((a) => a.name.endsWith(SUFFIXES[kind]))
		if (!asset) throw new Error(`the release ${release.tag_name} has no *${SUFFIXES[kind]}`)
		return [kind, { name: asset.name, url: asset.browser_download_url, size: asset.size }]
	})
	return Object.fromEntries(entries) as Record<IAssetKind, IAsset>
}

async function loadRelease(): Promise<IRelease> {
	let release: IRelease = structuredClone(fallback)
	try {
		const latest = await github<IGitHubRelease>('/releases/latest')
		release = {
			version: latest.tag_name.replace(/^v/, ''),
			url: latest.html_url,
			stars: fallback.stars,
			assets: assetsOf(latest)
		}
	} catch (error) {
		// on the build server a failed request stops the build, so the site already published stays
		if (process.env.CI) throw error
		console.warn(`[release] Using release-fallback.json (v${fallback.version}): ${String(error)}`)
	}
	try {
		const repository = await github<{ stargazers_count: number }>('')
		release.stars = repository.stargazers_count
	} catch (error) {
		console.warn(`[release] Star count unavailable, using ${fallback.stars}: ${String(error)}`)
	}
	return release
}

export const release: IRelease = await loadRelease()

// a file size as the page shows it, in whole megabytes of 2^20 bytes: "58 MB"
export function megabytes(bytes: number): string {
	return `${Math.round(bytes / 2 ** 20)} MB`
}
