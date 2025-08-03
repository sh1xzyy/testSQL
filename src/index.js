import { initDBConnection } from './db/initDBConnection.js'
import { setupServer } from './server.js'

const bootstrap = async () => {
	initDBConnection()
	setupServer()
}
bootstrap()
