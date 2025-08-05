import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Header.css';

const Header = () => {
	const location = useLocation();
	const isHomePage = location.pathname === '/';

	return (
		<header className='header'>
			<div className='container'>
				<div className='header-content'>
					<Link to='/' className='logo'>
						<span className='logo-icon'>🎮</span>
						<span className='logo-text'>Games Store</span>
					</Link>

					<nav className='nav'>
						<Link to='/' className={`nav-link ${isHomePage ? 'active' : ''}`}>
							Каталог
						</Link>
					</nav>
				</div>
			</div>
		</header>
	);
};

export default Header;
