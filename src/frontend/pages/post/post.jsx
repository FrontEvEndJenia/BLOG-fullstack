import { useEffect, useLayoutEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import styled from 'styled-components'
import { useMatch } from 'react-router-dom'
import { PostContent } from './components/post-content/post-content'
import { Comments } from './components/comments/comments'
import { loadPostAsync } from '../../actions/load-post-async'
import { RESET_POST_DATA } from '../../actions/reset-post-data'
import { selectPost } from '../../selectors/select-post'
import { PostForm } from './components/post-form/post-form'
import { Error } from '../../components/Error/error'
import { PrivateContent } from '../../components/PrivateContent/private-content'
import { ROLES } from '../../constants/roles'

const PostContainer = ({ className }) => {
	const dispatch = useDispatch()
	const post = useSelector(selectPost)
	const params = useParams()
	const isEditing = !!useMatch('/posts/:id/edit')
	const isCreating = !!useMatch('/post')
	const [error, setError] = useState(null)
	const [isLoading, setIsLoading] = useState(true)

	useLayoutEffect(() => {
		dispatch(RESET_POST_DATA)
	}, [dispatch, isCreating])

	useEffect(() => {
		if (isCreating) {
			setIsLoading(false)
			return
		}
		dispatch(loadPostAsync(params.id)).then((postData) => {
			setError(postData.error)
			setIsLoading(false)
		})
	}, [dispatch, params.id, isCreating])

	if (isLoading) {
		return null
	}

	const SpecificPostPage =
		isEditing || isCreating ? (
			<PrivateContent access={[ROLES.ADMIN]}>
				<div className={className}>
					<PostForm post={post} />
				</div>
			</PrivateContent>
		) : (
			<div className={className}>
				<PostContent post={post} />
				<Comments comments={post.comments} postId={post.id} />
			</div>
		)

	// Error - для несуществующей страницы
	return error ? <Error error={error} /> : SpecificPostPage
}

export const Post = styled(PostContainer)`
	padding: 40px 80px;
`
