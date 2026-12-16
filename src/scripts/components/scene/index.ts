import { scroll } from 'motion'
import { Component } from 'nemesia'
import { REDUCED_MOTION } from '../../shared/lib/motion'
import { createFollower } from './lib/follower'
import { watchHeights } from './lib/heights'

const LIVE_CLASS = 'live'
const CURRENT_CLASS = 'current'
const PROGRESS_PROPERTY = '--p'

type IOffset = NonNullable<NonNullable<Parameters<typeof scroll>[1]>['offset']>

// a block whose motion follows the scroll. while motion is allowed and `media` matches, the root has the
// class `live` and `--p`, its scroll progress from `from` to `to`, and the stylesheet turns `--p` into movement.
// `step` refs split the way into equal parts, `sized` refs give their height to the root as `--<data-size>`
export class SceneComponent extends Component('scene') {
	private steps = this.ref.optional.many.element('step')
	private sized = this.ref.optional.many.element('sized')
	private media = this.option.optional.string('media', { default: 'all' })
	private from = this.option.optional.string('from', { default: 'start end' })
	private to = this.option.optional.string('to', { default: 'end start' })

	// the scroll positions the way starts and ends at, while the block is live
	private range: [number, number] | undefined
	private stop: (() => void) | undefined
	private unwatch: (() => void) | undefined

	override onMount() {
		this.unwatch = watchHeights(this.sized, this.root)

		const reduced = window.matchMedia(REDUCED_MOTION)
		const fitting = window.matchMedia(this.media)
		const update = () => {
			this.stop?.()
			this.stop = !reduced.matches && fitting.matches ? this.start() : undefined
		}
		update()
		this.on([reduced, fitting], 'change', update)
		this.on(this.root, 'focusin', (event) => this.bringTo(event.target))
	}

	override onDestroy() {
		this.stop?.()
		this.unwatch?.()
	}

	// makes the block live and returns what makes it plain again
	private start() {
		this.root.classList.add(LIVE_CLASS)
		const follower = createFollower((progress) => this.show(progress))
		const detach = scroll(
			(progress: number, info: { y: { offset: number[] } }) => {
				const [start = 0, end = start] = info.y.offset
				this.range = [start, end]
				follower.to(progress)
			},
			{ target: this.root, offset: [this.from, this.to] as IOffset }
		)

		return () => {
			detach()
			follower.stop()
			this.range = undefined
			this.root.classList.remove(LIVE_CLASS)
			this.root.style.removeProperty(PROGRESS_PROPERTY)
			this.steps.forEach((step) => step.classList.remove(CURRENT_CLASS))
		}
	}

	private show(progress: number) {
		this.root.style.setProperty(PROGRESS_PROPERTY, progress.toFixed(4))
		if (this.steps.length === 0) return
		const current = Math.min(this.steps.length - 1, Math.floor(progress * this.steps.length))
		this.steps.forEach((step, index) => step.classList.toggle(CURRENT_CLASS, index === current))
	}

	// scrolls to the middle of the step that holds `target`, unless that step is the current one
	private bringTo(target: EventTarget | null) {
		if (!this.range || !(target instanceof Node)) return
		const index = this.steps.findIndex((step) => step.contains(target))
		if (index < 0 || this.steps[index]?.classList.contains(CURRENT_CLASS)) return
		const [start, end] = this.range
		window.scrollTo({ top: start + ((index + 0.5) / this.steps.length) * (end - start), behavior: 'instant' })
	}
}
