import styled from 'styled-components'
import { Icon } from '../../../../components/Icon/icon'
import { SpecialPanel } from '../special-panel/special-panel'
import { useNavigate } from 'react-router-dom'

const PostContentContainer = ({
	className,
	post: { id, title, image_url, content, published_at },
}) => {
	const navigate = useNavigate()
	return (
		<div className={className}>
			<img src={image_url} alt={title} />
			<h2>{title}</h2>
			<SpecialPanel
				id={id}
				margin="20px 0 20px 0"
				published_at={published_at}
				editButton={
					<div
						onClick={() => {
							navigate(`/posts/${id}/edit`)
						}}
					>
						<Icon id="fa-pencil-square-o" margin=" 0 5px 0 20px" />
					</div>
				}
			/>
			<div className="post-text">{content}</div>
		</div>
	)
}

export const PostContent = styled(PostContentContainer)`
	& img {
		float: left;
		margin: 0 20px 10px 0;
	}

	& .post-text {
		font-size: 18px;
		white-space: pre-line;
	}
`
