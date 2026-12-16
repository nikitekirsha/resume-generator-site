import { Component } from 'nemesia'

const STUCK_CLASS = 'stuck'
// how far the page scrolls before the bar counts as stuck, in pixels
const STUCK_AFTER = 8

// draws the bar's bottom border once the page is scrolled
export class NavComponent extends Component('nav', { root: 'header', multiple: false }) {
	override onMount() {
		this.update()
		this.on(window, 'scroll', () => this.update(), { passive: true })
	}

	private update() {
		this.root.classList.toggle(STUCK_CLASS, window.scrollY > STUCK_AFTER)
	}
}
