import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { Icon } from '../../../Icon/icon'
import { Button } from '../../../Button/button'
import { selectUserRole } from '../../../../selectors/select-user-role'
import { selectUserLogin } from '../../../../selectors/select-user-login'
import { ROLES } from '../../../../constants/roles'
import { logout } from '../../../../actions/logout'
import { checkAccess } from '../../../../utils/check-access'

const RightPanel = styled.div`
	display: flex;
	justify-content: flex-end;
	align-items: center;
`
const LoginDiv = styled.div`
	font-size: 18px;
	font-weight: 500;
	text-align: right;
	height: 32px;
	width: 71.42px;
`

const ControlPanelContainer = ({ className }) => {
	const navigate = useNavigate()
	const dispatch = useDispatch()
	const roleId = useSelector(selectUserRole)
	const login = useSelector(selectUserLogin)

	const onLogout = () => {
		dispatch(logout())
		sessionStorage.removeItem('userData')
	}

	const isAdmin = checkAccess(ROLES.ADMIN, roleId)

	return (
		<div className={className}>
			<RightPanel>
				{roleId === ROLES.GUEST ? (
					<Button width={100}>
						<Link to="/login">Войти</Link>
					</Button>
				) : (
					<>
						<LoginDiv>{login}</LoginDiv>
						<div onClick={onLogout}>
							<Icon id="fa-sign-out" margin="0 0 8px 10px" />
						</div>
					</>
				)}
			</RightPanel>
			<RightPanel>
				<div onClick={() => navigate(-1)}>
					<Icon id="fa-backward" margin="10px 0 0 0" />
				</div>
				{isAdmin && (
					<>
						<Link to="/post">
							<Icon id="fa-file-text-o" margin="10px 0 0 16px" />
						</Link>
						<Link to="/users">
							<Icon id="fa-users" margin="10px 0 0 16px" />
						</Link>
					</>
				)}
			</RightPanel>
		</div>
	)
}

export const ControlPanel = styled(ControlPanelContainer)``
