import { Link, NavLink } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header__container">
            <Link to="/" className="header__logo">
        {'{'}Finsweet
        </Link>
        
        <nav className="header__nav">
          <ul className="header__list">
            <li><NavLink to="/" className={({isActive}) => isActive ? 'active' : ''}>Home</NavLink></li>
            <li><NavLink to="/blog" className={({isActive}) => isActive ? 'active' : ''}>Blog</NavLink></li>
            <li><NavLink to="/about" className={({isActive}) => isActive ? 'active' : ''}>About Us</NavLink></li>
            <li><NavLink to="/contact" className={({isActive}) => isActive ? 'active' : ''}>Contact Us</NavLink></li>
          </ul>
          <button className="header__btn">Subscribe</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;