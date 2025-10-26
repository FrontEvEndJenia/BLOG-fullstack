import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { styled } from 'styled-components'
import { Input } from '../../components/Input/input'
import { Button } from '../../components/Button/button'
import { AuthFormError } from '../../components/AuthError/auth-form-error'
import { Link, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { selectUserRole } from '../../selectors/select-user-role'
import { setUser } from '../../actions/set-user'
import { ROLES } from '../../constants/roles'
import { useResetForm } from '../../hooks/use-reset-form'
import { request } from '../../utils/request'

const authSchema = yup.object().shape({
	login: yup
		.string()
		.required('Login - обязательное поле')
		.min(3, 'минимум 3 символа')
		.max(20, 'максимум 20 символов')
		.matches(/^\w+$/, 'Логин должен быть из букв и цифр'),
	password: yup
		.string()
		.required('Password - обязательное поле')
		.min(5, 'минимум 5 символов')
		.max(20, 'максимум 20 символов')
		.matches(/^\w+$/, 'Пароль должен быть из букв и цифр'),
})
export const AuthFormContainer = ({ className }) => {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		defaultValues: {
			login: '',
			password: '',
		},

		resolver: yupResolver(authSchema),
	})

	const roleId = useSelector(selectUserRole)
	const [serverError, setServerError] = useState(null)
	const dispatch = useDispatch()

	useResetForm(reset)

	const onSubmit = ({ login, password }) => {
		request('http://localhost:3001/login', 'POST', { login, password }).then(
			({ error, user }) => {
				if (error) {
					setServerError(`Ошибка сервера: ${error}`)
				}
				dispatch(setUser(user))
				sessionStorage.setItem('userData', JSON.stringify(user))
			},
		)
	}

	const formError = errors.login?.message || errors.password?.message
	const errorMessage = serverError || formError

	if (roleId !== ROLES.GUEST) {
		return <Navigate to="/" />
	}

	return (
		<div className={className}>
			<h2>Авторизация</h2>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Input
					type="text"
					placeholder="Login"
					autoComplete="username"
					{...register('login', { onChange: () => setServerError(null) })}
				/>
				<Input
					type="password"
					placeholder="Password"
					autoComplete="current-password"
					{...register('password', {
						onChange: () => {
							setServerError(null)
						},
					})}
				/>
				{errorMessage && <AuthFormError>{errorMessage}</AuthFormError>}
				<Button type="submit" disabled={!!formError}>
					Войти
				</Button>
				<StyledLink to="/register">Регистрация</StyledLink>
			</form>
		</div>
	)
}

const StyledLink = styled(Link)`
	text-align: center;
	text-decoration: underline;
	margin: 20px 0;
	font-size: 18px;
`

export const AuthForm = styled(AuthFormContainer)`
	display: flex;
	align-items: center;
	flex-direction: column;
	form {
		display: flex;
		flex-direction: column;
		width: 260px;
	}
`
