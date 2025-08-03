import express from 'express'
import cors from 'cors'
import { usersRouter } from './routes/users.js'
import { getEnvVar } from './utils/getEnvVar.js'

export const setupServer = () => {
	const app = express()

	app.use(cors())
	app.use(express.json())
	app.use('/users', usersRouter)

	const PORT = Number(getEnvVar('APP_PORT'))
	app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))
}
