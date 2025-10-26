import express from 'express'
import { register, login } from '../controllers/user.js'
import { mapUser } from '../mappers/mapUser.js'

export const authRouter = express.Router({ mergeParams: true })

authRouter.post('/register', async (req, res) => {
	try {
		const { user, token } = await register(req.body.login, req.body.password)
		res.cookie('token', token, { httpOnly: true }).send({
			error: null,
			user: mapUser(user),
		})
	} catch (err) {
		res.send({ error: err.message || 'Unknown error' })
	}
})

authRouter.post('/login', async (req, res) => {
	try {
		const { user, token } = await login(req.body.login, req.body.password)
		res.cookie('token', token, { httpOnly: true }).send({
			error: null,
			user: mapUser(user),
		})
	} catch (err) {
		res.send({ error: err.message || 'Unknown error' })
	}
})
authRouter.post('/logout', async (req, res) => {
	res.cookie('token', '', { httpOnly: true }).send({})
})
