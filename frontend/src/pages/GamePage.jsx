import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import apiService from '../services/api';
import '../styles/GameDetail.css';

const GamePage = () => {
	const { slug } = useParams();
	const navigate = useNavigate();
	const [game, setGame] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const loadGame = async () => {
		try {
			setLoading(true);
			setError(null);

			const gameData = await apiService.getGameBySlug(slug);
			setGame(gameData);
		} catch (err) {
			console.error('Ошибка загрузки игры:', err);
			setError(err.message || 'Не удалось загрузить информацию об игре.');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (slug) {
			loadGame();
		}
	}, [slug]);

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

	const formatDate = dateString => {
		if (!dateString) return 'Дата неизвестна';

		try {
			const date = new Date(dateString);
			return date.toLocaleDateString('ru-RU', {
				year: 'numeric',
				month: 'long',
				day: 'numeric',
			});
		} catch {
			return dateString;
		}
	};

	const handleRetry = () => {
		loadGame();
	};

	if (loading) {
		return (
			<div className='game-page'>
				<div className='container'>
					<div className='loading'>Загрузка информации об игре...</div>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className='game-page'>
				<div className='container'>
					<div className='error'>
						<h2>Ошибка загрузки</h2>
						<p>{error}</p>
						<div className='error-actions'>
							<button className='btn btn-primary' onClick={handleRetry}>
								Попробовать снова
							</button>
							<Link to='/' className='btn btn-secondary'>
								Вернуться к каталогу
							</Link>
						</div>
					</div>
				</div>
			</div>
		);
	}

	if (!game) {
		return (
			<div className='game-page'>
				<div className='container'>
					<div className='not-found'>
						<h2>Игра не найдена</h2>
						<p>Запрашиваемая игра не существует или была удалена.</p>
						<Link to='/' className='btn btn-primary'>
							Вернуться к каталогу
						</Link>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className='game-page'>
			<div className='container'>
				<nav className='breadcrumb'>
					<Link to='/' className='breadcrumb-link'>
						← Каталог игр
					</Link>
				</nav>

				<div className='game-detail'>
					<div className='game-detail-image'>
						<img
							src={game.poster || ''}
							alt={game.name}
							onError={handleImageError}
						/>
					</div>

					<div className='game-detail-info'>
						<h1 className='game-detail-title'>{game.name}</h1>

						<div className='game-detail-meta'>
							<div
								className={`game-detail-rating ${getRatingClass(game.rating)}`}
							>
								<span className='rating-icon'>★</span>
								<span className='rating-value'>{game.rating.toFixed(1)}</span>
								<span className='rating-label'>Рейтинг</span>
							</div>

							<div className='game-detail-release'>
								<span className='release-label'>Дата выхода:</span>
								<span className='release-date'>
									{formatDate(game.released)}
								</span>
							</div>
						</div>

						{game.description && (
							<div className='game-detail-description'>
								<h2>Описание</h2>
								<p>{game.description}</p>
							</div>
						)}

						<div className='game-detail-actions'>
							<Link to='/' className='btn btn-secondary'>
								← Вернуться к каталогу
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default GamePage;
