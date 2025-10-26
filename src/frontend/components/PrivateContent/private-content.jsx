import { Error } from '../Error/error'
import { useSelector } from 'react-redux'
import { selectUserRole } from '../../selectors/select-user-role'
import { ERROR } from '../../constants/error'
import { checkAccess } from '../../utils/check-access'

export const PrivateContent = ({ children, access, serverError = null }) => {
	const userRole = useSelector(selectUserRole)
	const accessError = checkAccess(access, userRole) ? null : ERROR.ACCESS_DENIED
	const error = serverError || accessError

	return error ? <Error error={error} /> : children
}
