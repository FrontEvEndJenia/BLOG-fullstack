import styled from 'styled-components'

const InputContainer = ({ className, width, ...props }) => {
	return <input className={className} width={width} {...props} />
}

export const Input = styled(InputContainer)`
	width: ${({ width = 'auto' }) => width};
	height: 40px;
	padding: 10px;
	border: 1px solid #000;
	margin: 0 0 10px;
	font-size: 18px;
`
