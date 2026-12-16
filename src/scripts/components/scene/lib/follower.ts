// how fast the shown value catches up with its target, in milliseconds
const CATCH_UP = 90
// the value is at its target once it is this close to it
const CLOSE_ENOUGH = 0.0005

// a value that trails its target a little, frame by frame, which takes the steps out of a mouse wheel.
// the first target is shown at once: a page opened in the middle must not play its way there
export const createFollower = (show: (value: number) => void) => {
	let target = 0
	let shown = 0
	let started = false
	let frame = 0
	let last = 0

	const tick = (now: number) => {
		const share = 1 - Math.exp(-(now - last) / CATCH_UP)
		last = now
		const next = shown + (target - shown) * share
		const there = Math.abs(target - next) < CLOSE_ENOUGH
		shown = there ? target : next
		show(shown)
		frame = there ? 0 : requestAnimationFrame(tick)
	}

	return {
		// gives the value a new target to go to
		to(value: number) {
			target = value
			if (!started) {
				started = true
				shown = value
				show(value)
				return
			}
			if (frame) return
			last = performance.now()
			frame = requestAnimationFrame(tick)
		},
		// stops the value where it is
		stop() {
			cancelAnimationFrame(frame)
			frame = 0
		}
	}
}
