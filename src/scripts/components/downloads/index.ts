import { Component } from 'nemesia'
import { getSystem } from '../../shared/lib/system'

const OWN_CLASS = 'you'
const PRIMARY_CLASS = 'primary'

// marks the download card of the visitor's system and makes its button the primary one
export class DownloadsComponent extends Component('downloads') {
	private cards = this.ref.many.element('card')
	private buttons = this.ref.many.tag('a', 'download')

	override onMount() {
		const system = getSystem()
		const own = this.cards.findIndex((card) => card.dataset.system === system)
		this.cards[own]?.classList.add(OWN_CLASS)
		this.buttons[own]?.classList.add(PRIMARY_CLASS)
	}
}
