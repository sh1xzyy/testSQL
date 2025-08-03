import { Router } from 'express'
import { conn } from '../db/initDBConnection.js'
import bcrypt from 'bcrypt'

export const usersRouter = Router()

usersRouter.get('/', (req, res) => {
	const query = 'SELECT * FROM users'
	conn.query(query, (err, result) => {
		if (err) {
			return res.status(500).json({ status: 500, message: err.message })
		}

		res.status(200).json({
			status: 200,
			message: 'Successfully get operation',
			data: result,
		})
	})
})

usersRouter.post('/', async (req, res) => {
	const { name, email, password } = req.body

	const checkEmailQuery = 'SELECT email FROM users WHERE email = ?'
	conn.query(checkEmailQuery, [email], async (err, result) => {
		if (err) {
			return res.status(500).json({ status: 500, message: err.message })
		}

		if (result.length > 0) {
			return res.status(400).json({
				status: 400,
				message: 'Email already in use',
			})
		}

		const hashedPassword = await bcrypt.hash(password, 10)
		const createUserQuery =
			'INSERT INTO users (name, email, password) VALUES (?, ?, ?)'
		conn.query(
			createUserQuery,
			[name, email, hashedPassword],
			(err, result) => {
				if (err) {
					return res.status(500).json({ status: 500, message: err.message })
				}

				res.status(201).json({
					status: 201,
					message: 'Successfully created new user',
					data: { id: result.insertId, name, email },
				})
			}
		)
	})
})
