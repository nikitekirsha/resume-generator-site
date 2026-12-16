import { Component } from 'nemesia'
import { isMotionReduced } from '../../shared/lib/motion'

const CLOSING_CLASS = 'closing'
const DURATION = 320
// the page's easing, read from its styles when it is there
const EASING_PROPERTY = '--ease'

// opens and closes a FAQ answer with an animated height. Without scripts, or with reduced motion, the
// `<details>` element opens and closes on its own
export class FaqItemComponent extends Component('faq-item', { root: 'details' }) {
	private summary = this.ref.tag('summary', 'summary')

	private running: Animation | undefined

	override onMount() {
		this.on(this.summary, 'click', (event) => {
			if (isMotionReduced()) return
			event.preventDefault()
			this.toggle()
		})
	}

	override onDestroy() {
		this.running?.cancel()
	}

	private toggle() {
		const details = this.root
		const opening = !details.open || details.classList.contains(CLOSING_CLASS)
		const from = details.offsetHeight
		this.running?.cancel()

		// the answer has to be in the layout while the height moves, whichever way it goes
		details.open = true
		details.classList.toggle(CLOSING_CLASS, !opening)
		const to = opening ? details.scrollHeight : this.summary.offsetHeight

		const easing = getComputedStyle(details).getPropertyValue(EASING_PROPERTY).trim() || 'ease'
		const animation = details.animate({ height: [`${from}px`, `${to}px`] }, { duration: DURATION, easing })
		this.running = animation
		animation.onfinish = () => {
			if (this.running !== animation) return
			this.running = undefined
			if (opening) return
			details.open = false
			details.classList.remove(CLOSING_CLASS)
		}
	}
}
