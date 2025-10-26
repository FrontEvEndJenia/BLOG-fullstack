export const mapComment = (comment) => {
	return {
		content: comment.content,
		author: comment.author.login,
		id: comment.id,
		published_at: comment.createdAt,
	}
}
