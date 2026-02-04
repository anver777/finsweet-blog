import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <Link to="/" className="footer__logo">
            {'{'}Finsweet
          </Link>
          <nav className="footer__nav">
            <ul className="footer__list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </nav>
        </div>
        
        <div className="footer__subscribe">
          <h2>Subscribe to our news letter to get latest updates and news</h2>
          <div className="footer__form">
            <input type="email" placeholder="Enter Your Email" />
            <button className="footer__btn">Subscribe</button>
          </div>
        </div>

        <div className="footer__bottom">
  <div className="footer__copy">
    <p>Finstreet 118 2561 Fintown</p>
    <p>Hello@finsweet.com 020 7993 2905</p>
  </div>
  
  <div className="footer__socials">
    <a href="#"><img src="/src/assets/icons/facebook.svg" alt="facebook" /></a>
    <a href="#"><img src="/src/assets/icons/twitter.svg" alt="twitter" /></a>
    <a href="#"><img src="/src/assets/icons/instagram.svg" alt="instagram" /></a>
    <a href="#"><img src="/src/assets/icons/linkedin.svg" alt="linkedin" /></a>
  </div>
</div>
      </div>
    </footer>
  );
};

export default Footer;