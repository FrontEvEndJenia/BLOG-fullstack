import { styled } from 'styled-components'
import { Input } from '../../../../components/Input/input'
import { Icon } from '../../../../components/Icon/icon'

const SearchContainer = ({ className, searchPhrase, onChange }) => {
	return (
		<div className={className}>
			<Input
				value={searchPhrase}
				onChange={onChange}
				placegolder="Поиск по заголовкам..."
				width="340px"
			/>
			<div className="search-block">
				<Icon id="fa-search" />
			</div>
		</div>
	)
}

export const Search = styled(SearchContainer)`
	display: flex;
	position: relative;
	align-items: center;
	width: 340px;
	height: 40px;
	margin: 40px auto 0;

	& .search-block {
		position: absolute;
		top: 3px;
		right: 9px;
	}

	& > input {
		padding: 10px 33px 10px 20px;
	}
`
