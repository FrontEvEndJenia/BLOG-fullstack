export const mapUser = (user) => {
	return {
		id: user.id,
		login: user.login,
		registered_at: user.createdAt,
		roleId: user.role,
	}
}
