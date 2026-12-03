import { useState } from 'react';
import { ArrowLeft, Heart, ShoppingCart, Star } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { books } from '../data/books';
import { useStore, formatPrice } from '../context/StoreContext';
import BookCover from '../components/books/BookCover';
import BookCard from '../components/books/BookCard';

function StarPicker({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <span className="star-picker">
      {[1,2,3,4,5].map(n => (
        <button
          key={n}
          type="button"
          className={`star-btn ${n <= (hover || value) ? 'active' : ''}`}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(n)}
          aria-label={`${n} star`}
        >
          <Star size={20} fill={n <= (hover || value) ? 'currentColor' : 'none'} />
        </button>
      ))}
    </span>
  );
}

export default function BookDetailPage() {
  const { id } = useParams();
  const book = books.find(b => b.id === Number(id));
  const { addToCart, wishlist, toggleWishlist, reviews, addReview, customer } = useStore();

  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewError, setReviewError] = useState('');

  if (!book) return (
    <main className="page-wrap">
      <h1>Book not found</h1>
      <Link to="/">Back to catalogue</Link>
    </main>
  );

  const related = books.filter(b =>
    b.id !== book.id && (b.category === book.category || b.tags.some(t => book.tags.includes(t)))
  ).slice(0, 3);

  const bookReviews = reviews[book.id] || [];

  const handleReviewSubmit = () => {
    if (reviewRating === 0) { setReviewError('Please select a star rating.'); return; }
    if (reviewText.trim().length < 10) { setReviewError('Review must be at least 10 characters.'); return; }
    addReview(book.id, {
      userName: customer ? customer.name : 'Anonymous Reader',
      rating: reviewRating,
      date: new Date().toLocaleDateString('en-IN'),
      comment: reviewText.trim(),
    });
    setReviewText('');
    setReviewRating(0);
    setReviewError('');
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  const avgRating = bookReviews.length
    ? (bookReviews.reduce((s, r) => s + r.rating, 0) / bookReviews.length).toFixed(1)
    : book.rating.toFixed(1);

  return (
    <main className="page-wrap detail-page refined-detail">
      <div className="breadcrumbs">
        <Link to="/">Home</Link> / {book.category} / {book.title}
      </div>

      {/* Book info grid */}
      <div className="detail-grid">
        <div className="detail-cover">
          <BookCover book={book} large />
        </div>
        <section className="detail-info">
          <span className="eyebrow">{book.category.toUpperCase()}</span>
          <h1>{book.title}</h1>
          <p className="detail-author">by <a>{book.author}</a></p>
          <p>{book.description}</p>
          <p>Published by <a>{book.publisher}</a> · Brand <a>{book.brand}</a></p>
          <div className="detail-tags">
            {book.tags.map(t => <span key={t}>{t}</span>)}
          </div>
          <div className="detail-rating">
            <Star fill="currentColor" /> {avgRating}
            <span>· {book.sold} copies sold · {bookReviews.length} reviews</span>
          </div>
          <strong className="detail-price">{formatPrice(book.price)}</strong>
          <small>Delivery by <b>{book.delivery}</b></small>
          <div className="detail-actions">
            <button className="primary-btn" onClick={() => addToCart(book)}>
              Add to Cart <ShoppingCart size={17} />
            </button>
            <button className="secondary-btn" onClick={() => toggleWishlist(book.id)}>
              <Heart size={17} fill={wishlist.includes(book.id) ? 'currentColor' : 'none'} />
              {wishlist.includes(book.id) ? 'Saved' : 'Add to Wishlist'}
            </button>
          </div>
          <div className="detail-meta">
            <span>Format <b>{book.format}</b></span>
            <span>Availability <b>{book.stock > 0 ? `${book.stock} in stock` : 'Out of stock'}</b></span>
            <span>Language <b>{book.language}</b></span>
          </div>
        </section>
      </div>

      {/* About the Writer */}
      {book.authorBio && (
        <section className="writer-bio-section">
          <h2>About the Writer</h2>
          <div className="writer-bio-card">
            <div className="writer-bio-avatar">
              {book.author.split(' ').map(w => w[0]).join('')}
            </div>
            <div className="writer-bio-body">
              <h3>{book.author}</h3>
              <p>{book.authorBio}</p>
              <Link to={`/?author=${encodeURIComponent(book.author)}`} className="writer-bio-link">
                View all books by {book.author} →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      <section className="reviews-section">
        <h2>Reader Reviews <span className="review-count">({bookReviews.length})</span></h2>
        <div className="reviews-layout">
          {/* Leave a review */}
          <div className="review-form-panel">
            <h3>Leave Your Review</h3>
            <StarPicker value={reviewRating} onChange={setReviewRating} />
            <textarea
              className="review-textarea"
              placeholder="Share your thoughts about this book…"
              value={reviewText}
              onChange={e => setReviewText(e.target.value)}
              rows={4}
            />
            {reviewError && <p className="error-text">{reviewError}</p>}
            {reviewSubmitted && <p className="review-success">Review submitted — thank you!</p>}
            <button className="primary-btn review-submit-btn" onClick={handleReviewSubmit}>
              Submit →
            </button>
          </div>

          {/* Existing reviews */}
          <div className="review-list">
            {bookReviews.length === 0 && (
              <p className="no-reviews">No reviews yet. Be the first to share your thoughts.</p>
            )}
            {bookReviews.map(r => (
              <article className="review-card" key={r.id}>
                <div className="review-card-head">
                  <span className="review-user">{r.userName}</span>
                  <span className="review-stars">
                    {[1,2,3,4,5].map(n => (
                      <Star key={n} size={13} fill={n <= r.rating ? 'currentColor' : 'none'} />
                    ))}
                  </span>
                  <span className="review-date">{r.date}</span>
                </div>
                <p className="review-comment">{r.comment}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Reads */}
      <section className="book-section detail-related">
        <div className="section-heading">
          <h2>Related Reads</h2>
        </div>
        <div className="book-grid">
          {related.map(b => <BookCard key={b.id} book={b} />)}
        </div>
      </section>

      <Link className="back-link" to="/">
        <ArrowLeft size={15} /> Back to catalogue
      </Link>
    </main>
  );
}
