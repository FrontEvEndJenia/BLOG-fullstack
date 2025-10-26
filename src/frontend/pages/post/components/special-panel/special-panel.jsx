import { styled } from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Icon } from '../../../../components/Icon/icon'
import { openModal } from '../../../../actions/open-modal'
import { CLOSE_MODAL } from '../../../../actions/close-modal'
import { removePostAsync } from '../../../../actions/remove-post-async'
import { ROLES } from '../../../../constants/roles'
import { selectUserRole } from '../../../../selectors/select-user-role'
import { checkAccess } from '../../../../utils/check-access'

const SpecialPanelContainer = ({ className, id, published_at, editButton }) => {
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const roleId = useSelector(selectUserRole)
	const isAdmin = checkAccess(ROLES.ADMIN, roleId)

	const onPostRemove = (id) => {
		dispatch(
			openModal({
				text: 'Вы действительно хотите удалить статью?',
				onConfirm: () => {
					dispatch(removePostAsync(id)).then(() => navigate('/'))
					dispatch(CLOSE_MODAL)
				},
				onCancel: () => dispatch(CLOSE_MODAL),
			}),
		)
	}

	return (
		<div className={className}>
			<div className="published-at">
				{published_at && <Icon id="fa-calendar-o" />}
				{published_at}
			</div>
			{isAdmin && (
				<div className="buttons">
					{editButton}
					<div onClick={() => onPostRemove(id)}>
						{published_at && <Icon id="fa-trash-o" />}
					</div>
				</div>
			)}
		</div>
	)
}

export const SpecialPanel = styled(SpecialPanelContainer)`
	display: flex;
	justify-content: space-between;
	margin: ${({ margin }) => margin};
	font-size: 18px;

	& .buttons {
		display: flex;
		font-size: 18px;
	}

	& i {
		font-size: 18px;
		position: relative;
		top: -1px;
	}

	& .published-at {
		display: flex;
	}
`
