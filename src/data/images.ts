// how screenshots are encoded, shared by the pictures and the hero image's preload
import type { ImageMetadata } from 'astro'

// widths offered to the browser; Astro leaves out those larger than the file
export const SHOT_WIDTHS = [480, 720, 960, 1280, 1600, 2160]
export const SHOT_QUALITY = 72

// the widest the hero screenshot is shown, in pixels
export const HERO_MAX_WIDTH = 1080

// the hero screenshot's displayed width: the screen without the gutters, up to its maximum
export const HERO_SIZES = `(max-width: ${HERO_MAX_WIDTH + 48}px) calc(100vw - 48px), ${HERO_MAX_WIDTH}px`

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/shots/*.png', {
	eager: true
})

// a screenshot from src/assets/shots by name
export function shotFile(name: string): ImageMetadata {
	const image = files[`../assets/shots/${name}.png`]?.default
	if (!image) throw new Error(`No screenshot named ${name} in src/assets/shots`)
	return image
}
