import './styles/BookCover.scss';
import type { Book } from '../../data/books';
export default function BookCover({ book, large = false }: { book: Book; large?: boolean }) {
  const symbols: Record<string, string> = { cream: '◎', red: '☼', teal: '↗', midnight: '✦', stars: '☾', space: '✧', yellow: '◉', house: '⌂', orange: '❋', purple: '✧', blue: '▧', green: '❀' };
  return <div className={`book-cover ${book.cover} ${large ? 'large' : ''}`} role="img" aria-label={`${book.title} cover`}><span className="cover-title">{book.coverText.split('\n').map((line, i) => <span key={i}>{line}</span>)}</span><span className="cover-art">{symbols[book.cover] || '✦'}</span><span className="cover-author">{book.coverAuthor}</span></div>;
}
