import jwt from 'jsonwebtoken'
const secret = 'process.env.JWT_SECRET'

export const tokenOperations = {
	generate(data) {
		return jwt.sign(data, secret, { expiresIn: '30d' })
	},
	verify(token) {
		if (!token) {
			throw new Error('Token not provided')
		}
		return jwt.verify(token, secret)
	},
}
