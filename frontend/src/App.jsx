import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import GamePage from './pages/GamePage';
import './styles/App.css';

function App() {
	return (
		<Router>
			<div className='app'>
				<Header />

				<main className='main-content'>
					<Routes>
						<Route path='/' element={<HomePage />} />
						<Route path='/game/:slug' element={<GamePage />} />
						<Route path='*' element={<NotFoundPage />} />
					</Routes>
				</main>
			</div>
		</Router>
	);
}

const NotFoundPage = () => (
	<div className='container'>
		<div
			className='not-found'
			style={{
				textAlign: 'center',
				padding: '60px 20px',
				background: 'linear-gradient(145deg, #1e1e3f, #16213e)',
				borderRadius: '16px',
				border: '1px solid rgba(255, 255, 255, 0.1)',
				margin: '40px 0',
			}}
		>
			<h1
				style={{
					fontSize: '4rem',
					color: '#667eea',
					marginBottom: '20px',
				}}
			>
				404
			</h1>
			<h2
				style={{
					color: '#ccc',
					marginBottom: '16px',
				}}
			>
				Страница не найдена
			</h2>
			<p
				style={{
					color: '#888',
					marginBottom: '24px',
				}}
			>
				Запрашиваемая страница не существует или была перемещена.
			</p>
			<a
				href='/'
				className='btn btn-primary'
				style={{ textDecoration: 'none' }}
			>
				Вернуться на главную
			</a>
		</div>
	</div>
);

export default App;
