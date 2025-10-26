export const hasRole = (roles) => {
	return (req, res, next) => {
		if (!roles.includes(req.user.role)) {
			res.send({ error: 'You are not authorized to access this resource' })
			return
		}
		next()
	}
}
