import express from 'express'
import { getUsers, getRoles, updateUser, deleteUser } from '../controllers/user.js'
import { hasRole } from '../middlewares/hasRole.js'
import { isAuthenticated } from '../middlewares/auth.js'
import { mapUser } from '../mappers/mapUser.js'
import { ADMIN } from '../constants/roles.js'

export const userRouter = express.Router({ mergeParams: true })

userRouter.get('/', isAuthenticated, hasRole([ADMIN]), async (req, res) => {
	const users = await getUsers()
	res.send({ data: users.map(mapUser) })
})
userRouter.get('/roles', isAuthenticated, hasRole([ADMIN]), async (req, res) => {
	const roles = getRoles()
	res.send({ data: roles })
})
userRouter.patch('/:id', isAuthenticated, hasRole([ADMIN]), async (req, res) => {
	const newUser = await updateUser(req.params.id, { role: req.body.roleId })
	res.send({ data: mapUser(newUser) })
})
userRouter.delete('/:id', isAuthenticated, hasRole([ADMIN]), async (req, res) => {
	await deleteUser(req.params.id)
	res.send({ error: null })
})
