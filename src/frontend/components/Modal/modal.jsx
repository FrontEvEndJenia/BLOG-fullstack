import { styled } from 'styled-components'
import { Button } from '../Button/button'
import { useSelector } from 'react-redux'
import { selectModalText } from '../../selectors/select-modal-text'
import { selectModalOnConfirm } from '../../selectors/select-modal-on-confirm'
import { selectModalOnCancel } from '../../selectors/select-modal-on-cancel'
import { selectModalIsOpen } from '../../selectors/select-modal-is-open'

const ModalContainer = ({ className }) => {
	const isOpen = useSelector(selectModalIsOpen)
	const text = useSelector(selectModalText)
	const onConfirm = useSelector(selectModalOnConfirm)
	const onCancel = useSelector(selectModalOnCancel)

	if (!isOpen) {
		return null
	}

	return (
		<div className={className}>
			<div className="overlay"></div>
			<div className="box">
				<h3>{text}</h3>
				<div className="buttons">
					<Button width="120px" onClick={onConfirm}>
						Да
					</Button>
					<Button width="120px" onClick={onCancel}>
						Отмена
					</Button>
				</div>
			</div>
		</div>
	)
}

export const Modal = styled(ModalContainer)`
	position: fixed;
	z-index: 10;
	top: 0;
	right: 0;
	bottom: 0;
	left: 0;

	& .overlay {
		position: absolute;
		width: 100%;
		height: 100%;
		background-color: rgba(0, 0, 0, 0.7);
	}

	& .box {
		position: relative;
		width: 400px;
		top: 50%;
		transform: translateY(-50%);
		margin: auto;
		text-align: center;
		z-index: 20;
		background-color: #fff;
		border: 3px solid #000;
		padding: 0 20px 20px 0;
	}

	& .buttons {
		display: flex;
		justify-content: center;
	}

	& .buttons button {
		margin: 0 5px;
	}
`
