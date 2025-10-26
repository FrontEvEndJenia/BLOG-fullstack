import styled from 'styled-components'
import { Icon } from '../../../../components/Icon/icon'
import { Input } from '../../../../components/Input/input'
import { SpecialPanel } from '../special-panel/special-panel'
import { useRef } from 'react'
import { useDispatch } from 'react-redux'
import { savePostAsync } from '../../../../actions/save-post-async'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useLayoutEffect } from 'react'

const PostFormContainer = ({
	className,
	post: { id, title, image_url, content, published_at },
}) => {
	const [imageUrlValue, setImageUrlValue] = useState(image_url)
	const [titleValue, setTitleValue] = useState(title)
	const contentRef = useRef(null)
	const dispatch = useDispatch()
	const navigate = useNavigate()

	useLayoutEffect(() => {
		setImageUrlValue(image_url)
		setTitleValue(title)
	}, [image_url, title])

	const onSave = () => {
		if (contentRef.current.innerText) {
			content = contentRef.current.innerText
		}
		dispatch(
			savePostAsync(id, {
				image_url: imageUrlValue,
				title: titleValue,
				content,
			}),
		).then(({ id }) => navigate(`/posts/${id}`))
	}

	const onImageUrlChange = ({ target }) => {
		setImageUrlValue(target.value)
	}
	const onTitleChange = ({ target }) => {
		setTitleValue(target.value)
	}

	return (
		<div className={className}>
			<Input
				value={imageUrlValue}
				onChange={onImageUrlChange}
				placeholder="Изображение..."
			/>
			<Input
				value={titleValue}
				onChange={onTitleChange}
				placeholder="Заголовок..."
			/>
			<SpecialPanel
				id={id}
				margin="20px 0 20px 0"
				published_at={published_at}
				editButton={
					<div onClick={onSave}>
						<Icon id="fa-floppy-o" margin=" 0 5px 0 20px" />
					</div>
				}
			/>
			<div
				ref={contentRef}
				contentEditable="true"
				suppressContentEditableWarning="false"
				className="post-text"
			>
				{content}
			</div>
		</div>
	)
}

export const PostForm = styled(PostFormContainer)`
	& img {
		float: left;
		margin: 0 20px 10px 0;
	}

	& .post-text {
		min-height: 80px;
		border: 1px solid #ccc;
		font-size: 18px;
		white-space: pre-line;
	}
`
