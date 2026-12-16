// the page's repeating content: facts, steps, cards, features, FAQ

// a screenshot from src/assets/shots by name, with what it shows
export interface IShot {
	name: string
	alt: string
}

interface ICard {
	title: string
	text: string
}

interface IShotCard extends ICard {
	shot: IShot
}

interface IFact extends ICard {
	icon: 'spark' | 'copies' | 'document' | 'desktop'
}

// the editor, shown whole on the first screen
export const hero: IShot = {
	name: 'editor',
	alt: 'The editor with a resume open: outline and versions on the left, the page in the middle, design settings on the right'
}

export const facts: IFact[] = [
	{
		icon: 'spark',
		title: 'Agents do the work',
		text: 'Any MCP client reads your resumes and proposes edits. Nothing changes until you accept it.'
	},
	{
		icon: 'copies',
		title: 'A version per job',
		text: 'Each version picks what to show. The text is shared, so a typo is fixed everywhere at once.'
	},
	{
		icon: 'document',
		title: 'PDFs that parse',
		text: 'One column, real text, working links. Screening software reads it in the right order.'
	},
	{
		icon: 'desktop',
		title: 'A real desktop app',
		text: 'One native binary. Works offline, no account, your resumes are plain files.'
	}
]

// a step of the agent story: the first three set it up, the last two show what comes back
interface IBeat extends ICard {
	// what the step shows beside its words: a drawn panel of that name, or the screenshot
	id: 'server' | 'setup' | 'ask' | 'review' | 'restyle'
	shot?: IShot
}

export const agentBeats: IBeat[] = [
	{
		id: 'server',
		title: 'Turn on the agent server',
		text: 'Settings, Agents. It is off until you switch it on, and it never leaves your computer.'
	},
	{
		id: 'setup',
		title: 'Copy one setup',
		text: 'The app shows the exact setup for your client: a command for the terminal or a few lines for its config file.'
	},
	{
		id: 'ask',
		title: 'Ask in plain words',
		text: 'The agent works through the same checks and exports you use.'
	},
	{
		id: 'review',
		title: 'You review every change',
		text: 'Each edit is marked on the page with the old text, the new text and the reason. Accept or reject them one by one. Undo takes it all back.',
		shot: {
			name: 'agent',
			alt: 'Three proposed changes marked on the page, each with a card showing the current text, the proposed text and the reason'
		}
	},
	{
		id: 'restyle',
		title: 'It can restyle the resume too',
		text: 'Theme, accent, font, density, paper size. The page is drawn in the proposed design, so you compare before and after and then decide.',
		shot: {
			name: 'design',
			alt: 'A proposed design change: the page drawn in a new theme with Current and Proposed buttons'
		}
	}
]

export const agentAsks: string[] = [
	'Tailor my resume to this job post',
	'Translate it to German',
	'Make it fit one page',
	'Try a calmer theme'
]

// what the app answers once the agent is done, in the app's own words
export const agentReply = 'Claude Code proposed 3 changes to "Product design"'

// the limits of the agent server, as one paragraph; `accent` marks the words set in the serif
export const agentTerms: { text: string; accent?: boolean }[] = [
	{
		text: 'The server listens on your computer only and stays off until you turn it on. By default it waits for'
	},
	{ text: 'your yes', accent: true },
	{
		text: 'before every change. In read-only mode the agent can read and change nothing. Any MCP client can connect.'
	}
]

export const features: IShotCard[] = [
	{
		title: 'Tailor it to the job',
		text: 'Paste a job post and see which of its keywords your version covers and which are missing. Fit to the job hides the bullets that do not help for this post, in one step you can undo.',
		shot: {
			name: 'job',
			alt: 'A pasted job post matched against the open version, with covered and missing keywords'
		}
	},
	{
		title: 'Check it before you send it',
		text: 'Every version gets a score from 0 to 100 and a short list of concrete hints. Open on a hint takes you to the place on the page. Only real errors block the export.',
		shot: { name: 'check', alt: 'The Check tab with a score of 92 and two hints' }
	},
	{
		title: 'See what a parser sees',
		text: 'Screening systems read your PDF as plain text. The app shows you exactly that text, so you catch a jumbled line before a recruiter does.',
		shot: { name: 'parser', alt: 'The resume as the plain text a parser receives' }
	}
]

export const moreFeatures: IShotCard[] = [
	{
		title: 'Bring what you have',
		text: 'Import a PDF, a Word file or plain text. The app shows what it found and asks about anything it is unsure of.',
		shot: { name: 'import', alt: 'The import review of a pasted CV' }
	},
	{
		title: 'Thirteen themes',
		text: 'All single column, all readable by parsers. Change fonts, spacing and colors, add a photo if your country expects one.',
		shot: { name: 'themes', alt: 'A resume in the Timeline theme with the Customize panel' }
	},
	{
		title: 'Twelve languages',
		text: 'The interface speaks twelve languages, and one resume can hold several. The app lists what is still untranslated.',
		shot: { name: 'languages', alt: 'The interface in German with a German resume' }
	}
]

interface ILocalPoint extends ICard {
	icon: 'lines' | 'offline' | 'clock'
}

export const localPoints: ILocalPoint[] = [
	{
		icon: 'lines',
		title: 'Plain JSON',
		text: 'One file per resume in a folder you choose. Read it, diff it, back it up.'
	},
	{
		icon: 'offline',
		title: 'No account, no cloud',
		text: 'Nothing is uploaded. The app works without the internet.'
	},
	{
		icon: 'clock',
		title: 'History for 90 days',
		text: 'Changes save as you type. Go back to any earlier state.'
	}
]

export const stack: string[] = ['Rust', 'GPUI', 'MCP', 'tagged PDF', 'MIT']

export const faq: { question: string; answer: string }[] = [
	{
		question: 'Is it really free?',
		answer: 'Yes. The app is open source under the MIT license. There is no paid tier and no account.'
	},
	{
		question: 'Do I need an AI agent to use it?',
		answer: 'No. It is a full resume editor on its own. Agents are an extra you turn on in Settings when you want one.'
	},
	{
		question: 'Which agents work with it?',
		answer:
			'Claude Code, Claude Desktop, Codex, Cursor, OpenCode and any other client that speaks MCP. The app shows the setup command for each.'
	},
	{
		question: 'Can an agent change my resume without asking?',
		answer:
			'Not by default. Every change waits as a proposal that you accept or reject on the page. You can also run the server read-only.'
	},
	{
		question: 'Where is my data?',
		answer:
			'On your computer, as one JSON file per resume in a folder you choose. Nothing is sent anywhere. An agent you connect sees what you let it read.'
	},
	{
		question: 'Will the PDF pass an ATS?',
		answer:
			'The PDF has one column, real text, embedded fonts and tags, and it is tested with five common text extractors. The app also shows you the exact text a parser gets.'
	}
]
