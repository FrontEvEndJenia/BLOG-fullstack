import styled from 'styled-components'
import { Icon } from '../../../components/Icon/icon'
import { TableRow } from './table-row'
import { useState } from 'react'
import { request } from '../../../utils/request'

const UserRowContainer = ({
	className,
	id,
	login,
	registered_at,
	roleId,
	roles,
	onUserRemove,
}) => {
	const [initialRoleId, setInitialRoleId] = useState(roleId)
	const [selectedRoleId, setSelectedRoleId] = useState(roleId)

	const onRolechange = ({ target }) => {
		setSelectedRoleId(target.value)
	}
	const isSaveButtonDisabled = selectedRoleId === initialRoleId

	const onRoleSave = (userId, newRoleId) => {
		request(`http://localhost:3001/users/${userId}`, 'PATCH', {
			roleId: String(newRoleId),
		}).then(() => {
			setInitialRoleId(newRoleId)
		})
	}

	return (
		<div className={className}>
			<TableRow border={true}>
				<div className="login-column">{login}</div>
				<div className="registered-column">{registered_at}</div>
				<div className="role-column">
					<select value={selectedRoleId} onChange={onRolechange}>
						{roles.map(({ id, name }) => (
							<option key={id} value={id}>
								{name}
							</option>
						))}
					</select>
					<div onClick={() => onRoleSave(id, selectedRoleId)}>
						<Icon
							disabled={isSaveButtonDisabled}
							id="fa-floppy-o"
							margin="5px 0 8px 10px"
						/>
					</div>
				</div>
			</TableRow>
			<div onClick={onUserRemove}>
				<Icon id="fa-trash-o" margin="5px 0 8px 10px" />
			</div>
		</div>
	)
}

export const UserRow = styled(UserRowContainer)`
	display: flex;
	margin-top: 10px;
`
