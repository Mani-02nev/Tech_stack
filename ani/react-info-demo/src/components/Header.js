import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
    const location = useLocation();

    return (
        <header className="header">
            <div className="header-content">
                <div className="logo">
                    {location.pathname === '/display' ? 'Database (Online)' : 'Demo React Page'}
                </div>
                <nav>
                    <ul className="nav-links">
                        <li>
                            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
                                Form
                            </Link>
                        </li>
                        <li>
                            <Link to="/display" className={location.pathname === '/display' ? 'active' : ''}>
                                Database
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Header;
