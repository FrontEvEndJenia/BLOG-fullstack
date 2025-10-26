import { Post } from '../models/post.js'
// add
export const addPost = async (postData) => {
	const newPost = await Post.create(postData)

	await newPost.populate({
		path: 'comments',
		populate: 'author',
	})
	return newPost
}
// update
export const updatePost = async (id, newPostData) => {
	const newPost = await Post.findByIdAndUpdate(id, newPostData, {
		returnDocument: 'after',
	})
	await newPost.populate({
		path: 'comments',
		populate: 'author',
	})
	return newPost
}

// delete
export const deletePost = (id) => {
	return Post.deleteOne({ _id: id })
}

// get list with search, pagination
export const getPostList = async (search = '', limit = 10, page = 1) => {
	const [posts, count] = await Promise.all([
		Post.find({ title: { $regex: search, $options: 'i' } })
			.limit(limit)
			.skip(limit * (page - 1))
			.sort({ createdAt: -1 }),
		Post.countDocuments({ title: { $regex: search, $options: 'i' } }),
	])

	return {
		posts,
		lastPage: Math.ceil(count / limit),
	}
}

// get item разворачиваю комменты и связанного с ним автора
export const getPost = (id) => {
	return Post.findById(id).populate({
		path: 'comments',
		populate: 'author',
	})
}
