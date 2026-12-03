import './styles/Footer.scss';
import { BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
export default function Footer(){return <footer className="footer refined-footer"><div><BookOpen size={18}/><b>Book Worm</b><span>Stories worth staying up for.</span></div><nav className="footer-links"><Link to="/">Catalogue</Link><Link to="/orders">Orders</Link><Link to="/wishlist">Wishlist</Link><Link to="/writers">Authors</Link><Link to="/cart">Basket</Link></nav><small>© 2026 Book Worm. Demo e-commerce storefront.</small></footer>}
