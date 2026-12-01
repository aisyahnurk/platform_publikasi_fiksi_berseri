import { useState } from 'react';
import { Link } from 'react-router-dom';

const GENRES = ['Semua', 'AU', 'Romance', 'Sci-Fi', 'Misteri', 'Fantasi'];

function Home({ stories, searchQuery }) {
  const [selectedGenre, setSelectedGenre] = useState('Semua');

  const filteredStories = stories.filter((story) => {
    const matchGenre = selectedGenre === 'Semua' || story.genre === selectedGenre;
    const matchSearch =
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchGenre && matchSearch;
  });

  return (
    <div className="container">
      {/* Hero Banner */}
      <div className="hero-banner">
        <div>
          <h1>Dunia Cerita Tanpa Batas.</h1>
          <p>
            Baca ribuan web novel dan Alternate Universe (AU) pilihan, atau mulai publikasikan karya fiksi berserimu sendiri hari ini.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/create-story">
              <button style={{ background: 'white', color: '#ff500a', border: 'none', padding: '11px 22px', borderRadius: '20px', fontWeight: '700' }}>
                Mulai Menulis
              </button>
            </Link>
          </div>
        </div>
        <div style={{ fontSize: '72px', opacity: 0.9 }}>📚</div>
      </div>

      {/* Filter Genre */}
      <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '14px' }}>Jelajahi Berdasarkan Genre</h2>
      <div className="genre-tabs">
        {GENRES.map((genre) => (
          <button
            key={genre}
            className={`genre-chip ${selectedGenre === genre ? 'active' : ''}`}
            onClick={() => setSelectedGenre(genre)}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Daftar Cerita */}
      {filteredStories.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#71717a', padding: '40px 0' }}>
          Tidak ada cerita yang cocok dengan pencarianmu.
        </p>
      ) : (
        <div className="story-grid">
          {filteredStories.map((story) => (
            <Link to={`/story/${story.id}`} key={story.id} className="story-card">
              {/* Sampul Buku */}
              <div className="book-cover" style={{ background: story.coverColor }}>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', opacity: 0.85 }}>
                  {story.genre}
                </span>
                <span style={{ fontSize: '14px', lineHeight: '1.2' }}>{story.title}</span>
              </div>

              {/* Info Cerita */}
              <div className="story-info">
                <div>
                  <h3 className="story-title">{story.title}</h3>
                  <p className="story-author">oleh @{story.author}</p>

                  <div className="story-stats">
                    <span>👁️ {story.reads}</span>
                    <span>⭐ {story.votes}</span>
                    <span>📑 {story.chapters.length} Bab</span>
                  </div>

                  <p className="story-synopsis">{story.synopsis}</p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="tag-badge">{story.genre}</span>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    color: story.status === 'Tamat' ? '#059669' : '#d97706'
                  }}>
                    ● {story.status}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;