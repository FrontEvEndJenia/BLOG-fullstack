import { request } from '../utils/request'
import { addComment } from './add-comment'

export const addCommentAsync = (postId, content) => (dispatch) => {
	request(`http://localhost:3001/posts/${postId}/comments`, 'POST', { content }).then(
		(comment) => {
			dispatch(addComment(comment.data))
		},
	)
}
