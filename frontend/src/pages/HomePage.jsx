import React, { useState, useEffect } from 'react';
import GamesList from '../components/GameList';
import apiService from '../services/api';

const HomePage = () => {
	const [games, setGames] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [sortBy, setSortBy] = useState('id');
	const [sortOrder, setSortOrder] = useState('ASC');

	const loadGames = async (sort = sortBy, order = sortOrder) => {
		try {
			setLoading(true);
			setError(null);

			const gamesData = await apiService.getAllGames(sort, order);
			setGames(gamesData);
		} catch (err) {
			console.error('Ошибка загрузки игр:', err);
			setError('Не удалось загрузить игры. Проверьте подключение к серверу.');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		loadGames();
	}, []);

	const handleSort = async (newSortBy, newSortOrder) => {
		if (sortBy === newSortBy && sortOrder === newSortOrder) {
			return;
		}

		setSortBy(newSortBy);
		setSortOrder(newSortOrder);
		await loadGames(newSortBy, newSortOrder);
	};

	const sortByRatingDesc = () => handleSort('rating', 'DESC');

	const sortByRatingAsc = () => handleSort('rating', 'ASC');

	const sortDefault = () => handleSort('id', 'ASC');

	const handleRetry = () => {
		loadGames();
	};

	return (
		<div className='home-page'>
			<div className='container'>
				<header className='page-header'>
					<h1 className='page-title'>Каталог Игр</h1>
					<p className='page-subtitle'>
						Откройте для себя лучшие игры всех времен
					</p>
				</header>

				<div className='sort-controls'>
					<button
						className={`sort-btn ${sortBy === 'id' ? 'active' : ''}`}
						onClick={sortDefault}
						disabled={loading}
					>
						По умолчанию
					</button>

					<button
						className={`sort-btn ${
							sortBy === 'rating' && sortOrder === 'DESC' ? 'active' : ''
						}`}
						onClick={sortByRatingDesc}
						disabled={loading}
					>
						★ Лучший рейтинг
					</button>

					<button
						className={`sort-btn ${
							sortBy === 'rating' && sortOrder === 'ASC' ? 'active' : ''
						}`}
						onClick={sortByRatingAsc}
						disabled={loading}
					>
						★ Худший рейтинг
					</button>
				</div>

				<GamesList games={games} loading={loading} error={error} />

				{error && !loading && (
					<div className='retry-section'>
						<button className='btn btn-primary' onClick={handleRetry}>
							Попробовать снова
						</button>
					</div>
				)}
			</div>
		</div>
	);
};

export default HomePage;
