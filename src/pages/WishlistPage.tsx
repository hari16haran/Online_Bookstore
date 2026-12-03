import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { books } from '../data/books';
import BookCard from '../components/books/BookCard';
import { useStore } from '../context/StoreContext';
export default function WishlistPage(){const {wishlist}=useStore();const saved=books.filter(b=>wishlist.includes(b.id));return <main className="page-wrap"><div className="page-title-row"><div><span className="eyebrow">YOUR COLLECTION</span><h1>My Wishlist <Heart size={22}/></h1><p>Books you’ve saved for another day.</p></div></div>{saved.length?<div className="book-grid">{saved.map(b=><BookCard key={b.id} book={b}/>)}</div>:<div className="empty-state"><h2>Your wishlist is waiting</h2><p>Save books you’d like to read later.</p><Link className="primary-btn" to="/">Discover books</Link></div>}</main>}
