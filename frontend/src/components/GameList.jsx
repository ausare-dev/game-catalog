import React from 'react';
import GameCard from './GameCard';
import '../styles/GameList.css';

const GamesList = ({ games, loading, error }) => {
	if (loading) {
		return (
			<div className='games-list-container'>
				<div className='loading'>Загрузка игр...</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className='games-list-container'>
				<div className='error'>
					<h3>Ошибка загрузки</h3>
					<p>{error}</p>
				</div>
			</div>
		);
	}

	if (!games || games.length === 0) {
		return (
			<div className='games-list-container'>
				<div className='empty-state'>
					<h3>Игры не найдены</h3>
					<p>К сожалению, не удалось найти игры для отображения.</p>
				</div>
			</div>
		);
	}

	return (
		<div className='games-list-container'>
			<div className='games-grid'>
				{games.map(game => (
					<GameCard key={game.id} game={game} />
				))}
			</div>

			<div className='games-count'>Найдено игр: {games.length}</div>
		</div>
	);
};

export default GamesList;
