import { Component } from 'nemesia'
import { SYSTEM_NAMES, getSystem } from '../../shared/lib/system'

// names the visitor's system on the first screen's download button
export class DownloadButtonComponent extends Component('download-button', { root: 'a' }) {
	private label = this.ref.element('label')

	override onMount() {
		const system = getSystem()
		if (system) this.label.textContent = `Download for ${SYSTEM_NAMES[system]}`
	}
}
