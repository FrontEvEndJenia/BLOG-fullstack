import { tokenOperations } from '../mappers/token.js'
import { User } from '../models/user.js'

export const isAuthenticated = async (req, res, next) => {
	const tokenData = tokenOperations.verify(req.cookies.token)

	const user = await User.findOne({ _id: tokenData.id })

	if (!user) {
		res.send({ error: 'User not authorized' })
		return
	}

	req.user = user

	next()
}
