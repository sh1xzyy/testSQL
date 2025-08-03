import mysql from 'mysql'
import { getEnvVar } from '../utils/getEnvVar.js'

export const conn = mysql.createConnection({
	host: getEnvVar('DB_HOST'),
	port: Number(getEnvVar('DB_PORT')),
	user: getEnvVar('DB_USER'),
	password: '',
	database: getEnvVar('DB_DATABASE'),
})

export const initDBConnection = () => {
	conn.connect(err => {
		if (err) {
			console.log('DB connection error:', err)
			process.exit(1)
		} else {
			console.log('DB has been connected')
		}
	})
}
