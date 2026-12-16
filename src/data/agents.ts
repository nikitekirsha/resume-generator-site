// the setup an agent client needs to reach the app, built the way the app builds it in its settings
// (crates/rg_mcp/src/command.rs and crates/rg_app/src/agents.rs in the app's repository)
import type { IRelease } from './release'

// the systems the page tells apart
export type ISystem = 'mac' | 'win' | 'linux'

export const SYSTEMS: ISystem[] = ['mac', 'win', 'linux']

// the name agents register the bridge under, and the subcommand that runs it
const SERVER_NAME = 'resume-generator'
const SUBCOMMAND = 'mcp'

// how a client is set up: with a shell command, or with JSON in its config file
export type ISetupKind = 'command' | 'json'

// what a setup needs to know about a system: the shell's prompt and where the app's executable is, as a
// shell command and as a JSON file write it
export type IProgram = Record<ISetupKind, string> & { prompt: string }

// the app knows its own path; the page assumes the usual install place on each system
function programOn(system: ISystem, release: IRelease): IProgram {
	switch (system) {
		case 'mac': {
			// the .app bundle from the disk image, dragged to Applications
			const path = '/Applications/Resume Generator.app/Contents/MacOS/resume-generator'
			return { prompt: '$ ', command: `'${path}'`, json: JSON.stringify(path) }
		}
		case 'win': {
			// the per-user installer puts the app in %LOCALAPPDATA%\Programs. PowerShell expands
			// $env: inside double quotes; a JSON file needs the full path
			const tail = String.raw`Programs\Resume Generator\resume-generator.exe`
			return {
				prompt: 'PS> ',
				command: `"$env:LOCALAPPDATA\\${tail}"`,
				json: JSON.stringify(String.raw`C:\Users\you\AppData\Local\${tail}`)
			}
		}
		case 'linux': {
			// agents run the AppImage itself, wherever it was saved; the app updates it in place
			const file = release.assets.linux.name
			return { prompt: '$ ', command: `~/Applications/${file}`, json: JSON.stringify(`/home/you/Applications/${file}`) }
		}
	}
}

// each system's program, for the page to put into the setups
export function programs(release: IRelease): Record<ISystem, IProgram> {
	return Object.fromEntries(SYSTEMS.map((system) => [system, programOn(system, release)])) as Record<ISystem, IProgram>
}

// a client the app explains the setup for, in the order of its tabs
export interface IClient {
	id: string
	name: string
	kind: ISetupKind
	// for JSON: the file it goes into or the clients it is for, shown above it
	where?: string
	// the setup's text before and after the program, which is all that differs between systems
	before: string
	after: string
}

// stands for the program while a setup's text is built
const PROGRAM = '<program>'

const around = (text: string, program: string) => {
	const [before = '', after = ''] = text.split(program)
	return { before, after }
}

const command = (tool: string) => ({
	kind: 'command' as const,
	...around(`${tool} mcp add ${SERVER_NAME} -- ${PROGRAM} ${SUBCOMMAND}`, PROGRAM)
})

const json = (entry: (program: string) => object) => ({
	kind: 'json' as const,
	...around(JSON.stringify(entry(PROGRAM), null, 2), JSON.stringify(PROGRAM))
})

const mcpServers = (program: string) => ({
	mcpServers: { [SERVER_NAME]: { command: program, args: [SUBCOMMAND] } }
})

export const CLIENTS: IClient[] = [
	{ id: 'claude-code', name: 'Claude Code', ...command('claude') },
	{ id: 'claude-desktop', name: 'Claude Desktop', where: 'claude_desktop_config.json', ...json(mcpServers) },
	{ id: 'codex', name: 'Codex', ...command('codex') },
	{ id: 'cursor', name: 'Cursor', where: '~/.cursor/mcp.json', ...json(mcpServers) },
	{
		id: 'opencode',
		name: 'OpenCode',
		where: '~/.config/opencode/opencode.json',
		...json((program) => ({
			mcp: { [SERVER_NAME]: { type: 'local', command: [program, SUBCOMMAND], enabled: true } }
		}))
	},
	{
		id: 'other',
		name: 'Other',
		where: 'any client that starts an MCP server over stdio',
		...json((program) => ({ type: 'stdio', command: program, args: [SUBCOMMAND] }))
	}
]
