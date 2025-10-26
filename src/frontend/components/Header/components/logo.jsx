import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Icon } from '../../Icon/icon'

const LargeText = styled.div`
	font-size: 48px;
	font-weight: 600;
	line-height: 48px;
	margin-top: 15px;
`
const SmallText = styled.div`
	font-size: 18px;
	font-weight: bold;
`

const LogoContainer = ({ className }) => {
	return (
		<Link to="/" className={className}>
			<Icon id="fa-code" size="70px" margin="0 10px 0 0" />
			<div>
				<LargeText>Блог</LargeText>
				<SmallText>Веб-разработчика</SmallText>
			</div>
		</Link>
	)
}

export const Logo = styled(LogoContainer)`
	display: flex;
	margin-top: -21px;
`
