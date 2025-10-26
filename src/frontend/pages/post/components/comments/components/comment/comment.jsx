import styled from 'styled-components'
import { Icon } from '../../../../../../components/Icon/icon'
import { useDispatch, useSelector } from 'react-redux'
import { removeCommentAsync } from '../../../../../../actions/remove-comment-async'
import { openModal } from '../../../../../../actions/open-modal'
import { CLOSE_MODAL } from '../../../../../../actions/close-modal'
import { checkAccess } from '../../../../../../utils/check-access'
import { ROLES } from '../../../../../../constants/roles'
import { selectUserRole } from '../../../../../../selectors/select-user-role'

const CommentContainer = ({
	className,
	postId,
	id,
	authLogin,
	published_at,
	content,
}) => {
	const dispatch = useDispatch()
	const roleId = useSelector(selectUserRole)
	const isAdminOrModerator = checkAccess([ROLES.ADMIN, ROLES.MODERATOR], roleId)
	const onCommentRemove = (id) => {
		dispatch(
			openModal({
				text: 'Вы действительно хотите удалить комментарий?',
				onConfirm: () => {
					dispatch(removeCommentAsync(postId, id))
					dispatch(CLOSE_MODAL)
				},
				onCancel: () => dispatch(CLOSE_MODAL),
			}),
		)
	}

	return (
		<div className={className}>
			<div className="comment">
				<div className="information-panel">
					<div className="author">
						<Icon id="fa-user-circle-o" margin=" 0 10px 0 0" />
						{authLogin}
					</div>
					<div className="published-at">
						<Icon id="fa-calendar-o" margin=" 0 10px 0 0" />
						{published_at}
					</div>
				</div>
				<div className="content-text">{content}</div>
			</div>
			{isAdminOrModerator && (
				<div onClick={() => onCommentRemove(id)}>
					<Icon id="fa-trash-o" margin="0 0 0 13px" />
				</div>
			)}
		</div>
	)
}

export const Comment = styled(CommentContainer)`
	display: flex;
	margin-top: 10px;

	& .information-panel {
		display: flex;
		justify-content: space-between;
	}
	& .author {
		display: flex;
	}
	& .published-at {
		display: flex;
	}
	& .comment {
		border: 1px solid #000;
		width: 100%;
		padding: 5px 10px;
	}
`
