import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/GameCard.css';

const GameCard = ({ game }) => {
	if (!game) {
		return null;
	}

	const { id, slug, name, poster, rating } = game;

	const handleImageError = e => {
		e.target.style.display = 'none';
		e.target.alt = 'Изображение недоступно';
	};

	const getRatingClass = rating => {
		if (rating >= 9) return 'rating-excellent';
		if (rating >= 8) return 'rating-great';
		if (rating >= 7) return 'rating-good';
		if (rating >= 6) return 'rating-average';
		return 'rating-poor';
	};

	return (
		<div className='game-card'>
			<Link to={`/game/${slug}`} className='game-card-link'>
				<div className='game-card-image-container'>
					<img
						src={poster || ''}
						alt={name}
						className='game-card-image'
						onError={handleImageError}
						loading='lazy'
					/>
					<div className='game-card-overlay'>
						<span className='view-details'>Подробнее</span>
					</div>
				</div>

				<div className='game-card-content'>
					<h3 className='game-card-title' title={name}>
						{name}
					</h3>

					<div className='game-card-footer'>
						<div className={`game-card-rating ${getRatingClass(rating)}`}>
							<span className='rating-icon'>★</span>
							<span className='rating-value'>{rating.toFixed(1)}</span>
						</div>
					</div>
				</div>
			</Link>
		</div>
	);
};

export default GameCard;
