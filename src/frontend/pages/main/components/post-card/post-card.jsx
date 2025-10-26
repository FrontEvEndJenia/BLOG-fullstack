import styled from 'styled-components'
import { Icon } from '../../../../components/Icon/icon'
import { Link } from 'react-router-dom'

const PostCardContainer = ({
	className,
	id,
	title,
	image_url,
	published_at,
	commentsCount,
}) => {
	return (
		<div className={className}>
			<Link to={`/posts/${id}`}>
				<img src={image_url} alt={title}></img>
				<div className="post-card-footer">
					<h4>{title}</h4>
					<div className="post-card-info">
						<div className="published-at">
							<Icon id="fa-calendar-o" />
							{published_at}
						</div>
						<div className="comments-count">
							<Icon id="fa-comment-o" />
							{commentsCount}
						</div>
					</div>
				</div>
			</Link>
		</div>
	)
}

export const PostCard = styled(PostCardContainer)`
	display: flex;
	flex-direction: column;
	width: 280px;
	margin: 20px;
	border: 1px solid #000;

	& img {
		display: block;
		width: 100%;
	}

	& .post-card-footer {
		padding: 5px;
		border-top: 1px solid #000;
	}

	& h4 {
		margin: 0;
	}

	& .post-card-info {
		display: flex;
		justify-content: space-between;
		padding: 5px;
		margin-top: 5px;
	}

	& .comments-count {
		display: flex;
	}

	& .published-at {
		display: flex;
	}
`
