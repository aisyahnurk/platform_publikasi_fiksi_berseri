import { Link } from 'react-router-dom';
import StoryCard from '../components/StoryCard';

function Library({ stories, library }) {
  const saved = stories.filter((s) => library.includes(s.id));

  return (
    <div className="container">
      <div className="page-head">
        <h1>Library</h1>
        <p className="muted">Cerita yang kamu simpan untuk dibaca nanti.</p>
      </div>

      {saved.length > 0 ? (
        <div className="story-grid">
          {saved.map((s) => (
            <StoryCard key={s.id} story={s} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h3>Library kamu masih kosong</h3>
          <p className="muted">Buka halaman sebuah cerita, lalu pilih Simpan untuk menaruhnya di sini.</p>
          <Link to="/" className="btn btn-primary">Cari cerita</Link>
        </div>
      )}
    </div>
  );
}

export default Library;
