import type { ISystem } from '@/data/agents'

export const SYSTEM_NAMES: Record<ISystem, string> = {
	mac: 'macOS',
	win: 'Windows',
	linux: 'Linux'
}

// the visitor's desktop system, guessed from the browser. A phone or a tablet has none: the app does not run
// there, so the page stays as it is written
export const getSystem = (): ISystem | undefined => {
	const hints = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData
	const platform = hints?.platform ?? ''
	const agent = navigator.userAgent
	// an iPad says it is a Mac; a Mac has no touch screen
	const handheld = /Android|iPhone|iPad|iPod/i.test(`${platform} ${agent}`) || navigator.maxTouchPoints > 1
	if (/Windows/i.test(`${platform} ${agent}`)) return 'win'
	if (handheld) return undefined
	if (/Linux|Chrome OS|X11|CrOS/i.test(`${platform} ${agent}`)) return 'linux'
	return 'mac'
}
