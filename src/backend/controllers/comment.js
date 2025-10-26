import { Comment } from '../models/comment.js'
import { Post } from '../models/post.js'

// add
export const addComment = async (postId, comment) => {
	const newComment = await Comment.create(comment)
	//push comment
	await Post.findByIdAndUpdate(postId, { $push: { comments: newComment } })
	await newComment.populate('author')
	return newComment
}

// delete
export const deleteComment = async (postId, commId) => {
	await Comment.deleteOne({ _id: commId })
	// delete comment from post
	await Post.findByIdAndUpdate(postId, { $pull: { comments: commId } })
}
