import styled from 'styled-components'
import { Button } from '../../../../components/Button/button'

const PaginationContainer = ({ className, page, setPage, lastPage }) => {
	return (
		<div className={className}>
			<Button disabled={page === 1} onClick={() => setPage(1)}>
				В начало
			</Button>
			<Button disabled={page === 1} onClick={() => setPage(page - 1)}>
				Предыдущая
			</Button>
			<div className="current-page">Страница: {page}</div>
			<Button disabled={lastPage === page} onClick={() => setPage(page + 1)}>
				Следующая
			</Button>
			<Button disabled={lastPage === page} onClick={() => setPage(lastPage)}>
				В конец
			</Button>
		</div>
	)
}

export const Pagination = styled(PaginationContainer)`
	display: flex;
	justify-content: center;
	margin: 0 0 20px;
	padding: 0 35px;

	& button {
		margin: 0 5px;
		width: 100%;
	}

	& .current-page {
		width: 100%;
		height: 32px;
		margin: 0 5px;
		font-size: 20px;
		font-weight: 500;
		line-height: 26px;
		text-align: center;
		border: 1px solid black;
	}
`
