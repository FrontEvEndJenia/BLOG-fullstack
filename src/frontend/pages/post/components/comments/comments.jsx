import styled from 'styled-components'
import { useState } from 'react'
import { Icon } from '../../../../components/Icon/icon'
import { Comment } from './components/comment/comment'
import { useDispatch, useSelector } from 'react-redux'
import { addCommentAsync } from '../../../../actions/add-comment-async'
import { ROLES } from '../../../../constants/roles'
import { selectUserRole } from '../../../../selectors/select-user-role'

const CommentsContainer = ({ className, comments, postId }) => {
	const [newComment, setNewComment] = useState('')
	const dispatch = useDispatch()
	const onNewCommentAdd = (postId, content) => {
		dispatch(addCommentAsync(postId, content))
		setNewComment('')
	}
	const userRole = useSelector(selectUserRole)
	const isGuest = userRole === ROLES.GUEST

	return (
		<div className={className}>
			{!isGuest && (
				<div className="new-comment">
					<textarea
						name="comment"
						value={newComment}
						placeholder="Комментарий"
						onChange={({ target }) => setNewComment(target.value)}
					></textarea>
					<div onClick={() => onNewCommentAdd(postId, newComment)}>
						<Icon id="fa-paper-plane-o" margin="10px 0 0 10px" />
					</div>
				</div>
			)}

			<div className="comments">
				{comments.map(({ id, author, content, published_at }) => (
					<Comment
						key={id}
						postId={postId}
						id={id}
						authLogin={author}
						content={content}
						published_at={published_at}
					/>
				))}
			</div>
		</div>
	)
}

export const Comments = styled(CommentsContainer)`
	width: 580px;
	margin: 0 auto;

	& .new-comment {
		width: 100%;
		display: flex;
		margin: 20px 0 0;
	}
	& .new-comment textarea {
		width: 100%;
		height: 120px;
		font-size: 18px;
		resize: none;
	}
`
