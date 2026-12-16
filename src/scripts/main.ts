// the page's behavior: every component, registered once and mounted on the body
import { createApp } from 'nemesia'
import { AgentSetupComponent } from './components/agent-setup'
import { DownloadButtonComponent } from './components/download-button'
import { DownloadsComponent } from './components/downloads'
import { FaqItemComponent } from './components/faq-item'
import { NavComponent } from './components/nav'
import { SceneComponent } from './components/scene'

const app = createApp()
app.register([
	AgentSetupComponent,
	DownloadButtonComponent,
	DownloadsComponent,
	FaqItemComponent,
	NavComponent,
	SceneComponent
])
app.mount()
