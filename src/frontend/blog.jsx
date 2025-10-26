import styled from 'styled-components'
import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header/header'
import { Footer } from './components/Footer/footer'
import { AuthForm } from './pages/authorization/authorization'
import { RegForm } from './pages/registration/registration'
import { Users } from './pages/users/users'
import { Post } from './pages/post/post'
import { useLayoutEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setUser } from './actions/set-user'
import { Modal } from './components/Modal/modal'
import { Main } from './pages/main/main'
import { Error } from './components/Error/error'
import { ERROR } from './constants/error'

const AppColumn = styled.div`
	display: flex;
	justify-content: space-between;
	flex-direction: column;
	width: 1000px;
	min-height: 100%;
	background-color: #fff;
	margin: 0 auto;
`
const Page = styled.div`
	padding: 120px 0 20px;
`

export const Blog = () => {
	const dispatch = useDispatch()

	useLayoutEffect(() => {
		const currentUserData = JSON.parse(sessionStorage.getItem('userData'))
		if (!currentUserData) {
			return
		}
		dispatch(setUser({ ...currentUserData, roleId: Number(currentUserData.roleId) }))
	}, [dispatch])

	return (
		<AppColumn>
			<Header />
			<Page>
				<Routes>
					<Route path="/" element={<Main />} />
					<Route path="/login" element={<AuthForm />} />
					<Route path="/register" element={<RegForm />} />
					<Route path="/users" element={<Users />} />
					<Route path="/post" element={<Post />} />
					<Route path="/posts/:id" element={<Post />} />
					<Route path="/posts/:id/edit" element={<Post />} />
					<Route path="*" element={<Error error={ERROR.PAGE_NOT_EXIST} />} />
				</Routes>
			</Page>
			<Footer />
			<Modal />
		</AppColumn>
	)
}
