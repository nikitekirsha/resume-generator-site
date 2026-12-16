import { Component } from 'nemesia'
import { SYSTEMS, type IProgram, type ISystem } from '@/data/agents'
import { getSystem } from '../../shared/lib/system'

const COPIED_LABEL = 'Copied'
// how long the button says it has copied, in milliseconds
const COPIED_FOR = 1400

type IPrograms = Record<ISystem, IProgram>

const isPrograms = (value: unknown): value is IPrograms =>
	typeof value === 'object' &&
	value !== null &&
	SYSTEMS.every((system) => typeof (value as IPrograms)[system]?.command === 'string')

// the tabs with the setup of each agent client. Puts in the program's path on the visitor's system, moves
// between tabs with the mouse and the arrow keys, and copies the open setup
export class AgentSetupComponent extends Component('agent-setup') {
	private tabs = this.ref.many.button('tab')
	private panels = this.ref.many.element('panel')
	private codes = this.ref.many.element('code')
	private prompts = this.ref.optional.many.element('prompt')
	private paths = this.ref.optional.many.element('program')
	private copy = this.ref.button('copy')
	private programs = this.option.json<IPrograms>('programs', { validate: isPrograms })

	private active = 0
	private copyLabel = ''
	private reset: number | undefined

	override onMount() {
		this.copyLabel = this.copy.textContent ?? ''
		this.showSystem()
		this.activate(0)

		this.on(this.tabs, 'click', (_event, _tab, index) => this.activate(index))
		this.on(this.tabs, 'keydown', (event, _tab, index) => {
			const last = this.tabs.length - 1
			const keys: Record<string, number> = {
				ArrowRight: index === last ? 0 : index + 1,
				ArrowLeft: index === 0 ? last : index - 1,
				Home: 0,
				End: last
			}
			const next = keys[event.key]
			if (next === undefined) return
			event.preventDefault()
			this.activate(next)
			this.tabs[next]?.focus()
		})
		this.on(this.copy, 'click', () => this.copyText(this.codes[this.active]?.textContent ?? ''))
	}

	override onDestroy() {
		window.clearTimeout(this.reset)
	}

	// writes the setups for the visitor's system, when it is one the app runs on
	private showSystem() {
		const system = getSystem()
		if (!system) return
		const program = this.programs[system]
		this.prompts.forEach((prompt) => {
			prompt.textContent = program.prompt
		})
		this.paths.forEach((path) => {
			const kind = path.dataset.kind
			if (kind === 'command' || kind === 'json') path.textContent = program[kind]
		})
	}

	private activate(index: number) {
		this.active = index
		this.tabs.forEach((tab, current) => {
			tab.setAttribute('aria-selected', String(current === index))
			tab.tabIndex = current === index ? 0 : -1
		})
		this.panels.forEach((panel, current) => {
			panel.hidden = current !== index
		})
	}

	private async copyText(text: string) {
		try {
			await navigator.clipboard.writeText(text)
		} catch {
			// without clipboard access the text is selected, ready to copy by hand
			const code = this.codes[this.active]
			if (code) window.getSelection()?.selectAllChildren(code)
			return
		}
		if (this.signal.aborted) return
		this.copy.textContent = COPIED_LABEL
		window.clearTimeout(this.reset)
		this.reset = window.setTimeout(() => {
			this.copy.textContent = this.copyLabel
		}, COPIED_FOR)
	}
}
