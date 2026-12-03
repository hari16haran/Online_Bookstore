import './styles/BookCard.scss';
import { Heart, Plus, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Book } from '../../data/books';
import { useStore, formatPrice } from '../../context/StoreContext';
import BookCover from './BookCover';
export default function BookCard({ book }: { book: Book }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  return <article className="book-card refined-book-card"><div className="book-card-cover"><Link to={`/book/${book.id}`}><BookCover book={book}/></Link><button className={`wish-toggle ${wishlist.includes(book.id) ? 'is-saved' : ''}`} onClick={() => toggleWishlist(book.id)} aria-label="Toggle wishlist"><Heart size={17} fill={wishlist.includes(book.id) ? 'currentColor' : 'none'}/></button>{book.badge && <span className="book-badge">{book.badge}</span>}</div><div className="book-copy"><Link className="book-title" to={`/book/${book.id}`}>{book.title}</Link><div className="byline">by <span>{book.author}</span></div><p>{book.description}</p><div className="book-rating"><Star size={13} fill="currentColor"/> {book.rating.toFixed(1)} <span>({book.sold} sold)</span></div><span className="format">{book.format}</span><strong className="price">{formatPrice(book.price)}</strong><small>Delivery by <b>{book.delivery}</b></small><button className="quick-add" onClick={() => addToCart(book)}><Plus size={14}/> Add to cart</button></div></article>;
}
