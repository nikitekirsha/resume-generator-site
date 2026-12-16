// keeps a custom property on `root` equal to the height of each element, for layouts that CSS cannot measure
// itself: the property is named by the element's `data-size`. Returns what stops it
export const watchHeights = (elements: HTMLElement[], root: HTMLElement): (() => void) => {
	const observer = new ResizeObserver((entries) => {
		for (const { target } of entries) {
			if (!(target instanceof HTMLElement) || !target.dataset.size) continue
			root.style.setProperty(`--${target.dataset.size}`, `${target.offsetHeight}px`)
		}
	})
	elements.forEach((element) => observer.observe(element))
	return () => observer.disconnect()
}
