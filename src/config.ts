// the app's repository on GitHub, as owner/name
export const APP_REPOSITORY = 'nikitekirsha/resume-generator'

export const APP_URL = `https://github.com/${APP_REPOSITORY}`

// the page that lists every release with its checksums
export const RELEASES_URL = `${APP_URL}/releases`

// the star count shows beside "Star on GitHub" from this many stars on
export const STAR_THRESHOLD = 50

// the site's base path with a slash at the end, the start of every address inside the site
export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/')

// how many pixels a rem is: the page's sizes are written in rem
const REM = 16

// a length in pixels as the stylesheet writes it
export const rem = (pixels: number) => `${pixels / REM}rem`

// the height of the navigation bar in pixels, which pinned scenes stay under
export const NAV_HEIGHT = 64

// a pinned scene needs a screen at least this high, in pixels
export const PINNED_MIN_HEIGHT = 640
