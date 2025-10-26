import bcrypt from 'bcrypt'
import { User } from '../models/user.js'
import { tokenOperations } from '../mappers/token.js'
import { ADMIN, MODERATOR, USER } from '../constants/roles.js'

// register
export const register = async (login, password) => {
	if (!password) {
		throw new Error('Password is empty')
	}

	const passwordHash = await bcrypt.hash(password, 10)
	const user = await User.create({ login, password: passwordHash })
	const token = tokenOperations.generate({ id: user.id })

	return { user, token }
}

export const login = async (login, password) => {
	const user = await User.findOne({ login })

	if (!user) {
		throw new Error('User not found')
	}

	const isPasswordMatch = await bcrypt.compare(password, user.password)

	if (!isPasswordMatch) {
		throw new Error('User with this login and password not found')
	}

	const token = tokenOperations.generate({ id: user.id })

	return { token, user }
}

export const getUsers = () => {
	return User.find()
}

export const getRoles = () => {
	return [
		{ id: ADMIN, name: 'Admin' },
		{ id: MODERATOR, name: 'Moderator' },
		{ id: USER, name: 'User' },
	]
}

export const deleteUser = async (id) => {
	return User.deleteOne({ _id: id })
}

export const updateUser = async (id, updUserData) => {
	return User.findByIdAndUpdate(id, updUserData, { new: true })
}
