import mongoose from 'mongoose'
import { mapComment } from './mapComment.js'

export const mapPost = (post) => {
	return {
		id: post.id,
		title: post.title,
		image_url: post.image,
		content: post.content,
		published_at: post.createdAt,
		comments: post.comments.map((comm) =>
			mongoose.isObjectIdOrHexString(comm) ? comm : mapComment(comm),
		),
	}
}
