import { Link, useLocation } from 'react-router-dom';
import { Sparkles, ShoppingBag } from 'lucide-react';
import './Header.css';

const Header = () => {
    const location = useLocation();

    return (
        <header className="header glass">
            <div className="container header-content">
                <Link to="/" className="logo">
                    <Sparkles className="logo-icon" size={24} />
                    <span className="brand-font">Glow by Sophia</span>
                </Link>
                <nav className="nav-links">
                    <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
                        Home
                    </Link>
                    <Link to="/reservation" className="btn-gold nav-btn">
                        <ShoppingBag size={18} />
                        <span>Order Now</span>
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
