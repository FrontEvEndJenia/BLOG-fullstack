import express from 'express'
import {
	getPostList,
	getPost,
	addPost,
	updatePost,
	deletePost,
} from '../controllers/post.js'
import { addComment, deleteComment } from '../controllers/comment.js'
import { isAuthenticated } from '../middlewares/auth.js'
import { hasRole } from '../middlewares/hasRole.js'
import { mapPost } from '../mappers/mapPost.js'
import { mapComment } from '../mappers/mapComment.js'
import { ADMIN, MODERATOR } from '../constants/roles.js'

export const postRouter = express.Router({ mergeParams: true })

postRouter.get('/', async (req, res) => {
	const { posts, lastPage } = await getPostList(
		req.query.search,
		req.query.limit,
		req.query.page,
	)
	res.send({ data: { lastPage, posts: posts.map(mapPost) } })
})

postRouter.get('/:id', async (req, res) => {
	const post = await getPost(req.params.id)
	res.send({ data: mapPost(post) })
})

postRouter.post('/:id/comments', isAuthenticated, async (req, res) => {
	const newComment = await addComment(req.params.id, {
		content: req.body.content,
		author: req.user.id,
	})
	res.send({ data: mapComment(newComment) })
})

postRouter.delete(
	'/:postId/comments/:commId',
	isAuthenticated,
	hasRole([ADMIN, MODERATOR]),
	async (req, res) => {
		await deleteComment(req.params.postId, req.params.commId)
		res.send({ error: null })
	},
)

postRouter.post('/', isAuthenticated, hasRole([ADMIN]), async (req, res) => {
	const newPost = await addPost({
		title: req.body.title,
		image: req.body.image_url,
		content: req.body.content,
	})
	res.send({ data: mapPost(newPost) })
})

postRouter.patch('/:id', isAuthenticated, hasRole([ADMIN]), async (req, res) => {
	const updatedPost = await updatePost(req.params.id, {
		title: req.body.title,
		image: req.body.image_url,
		content: req.body.content,
	})
	res.send({ data: mapPost(updatedPost) })
})

postRouter.delete('/:id', isAuthenticated, hasRole([ADMIN]), async (req, res) => {
	await deletePost(req.params.id)
	res.send({ error: null })
})
