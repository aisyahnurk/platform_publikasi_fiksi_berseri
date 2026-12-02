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
      {/* Editorial Hero Banner */}
      <div className="hero-banner">
        <div>
          <span className="hero-eyebrow">Edisi Pilihan Minggu Ini</span>
          <h1>Kisah yang Ditulis dengan Hati, Dibaca Tanpa Henti.</h1>
          <p>
            Jelajahi koleksi web novel dan Alternate Universe terkurasi, atau mulai bagikan bab pertama dari cerita yang selama ini kamu simpan.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/create-story">
              <button style={{
                background: '#faf9f6',
                color: '#1c1917',
                border: 'none',
                padding: '12px 26px',
                borderRadius: '99px',
                fontWeight: '600',
                fontSize: '14px'
              }}>
                Mulai Menulis Naskah
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Filter Genre */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '16px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Koleksi Cerita Terkini</h2>
        <span style={{ fontSize: '13px', color: '#8a817c' }}>{filteredStories.length} karya tersedia</span>
      </div>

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
        <p style={{ textAlign: 'center', color: '#8a817c', padding: '56px 0' }}>
          Tidak ada karya yang sesuai dengan kata kunci pencarianmu.
        </p>
      ) : (
        <div className="story-grid">
          {filteredStories.map((story) => (
            <Link to={`/story/${story.id}`} key={story.id} className="story-card">
              {/* Sampul Buku dengan efek jilid */}
              <div className="book-cover" style={{ background: story.coverColor }}>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.85 }}>
                  {story.genre}
                </span>
                <span className="book-cover-title">{story.title}</span>
              </div>

              {/* Info Cerita */}
              <div className="story-info">
                <div>
                  <h3 className="story-title">{story.title}</h3>
                  <p className="story-author">oleh @{story.author}</p>

                  <div className="story-stats">
                    <span>{story.reads} dibaca</span>
                    <span>•</span>
                    <span>{story.votes} vote</span>
                    <span>•</span>
                    <span>{story.chapters.length} bab</span>
                  </div>

                  <p className="story-synopsis">{story.synopsis}</p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '6px', borderTop: '1px solid #f3f1ed' }}>
                  <span className="tag-badge">{story.genre}</span>
                  <span style={{
                    fontSize: '11.5px',
                    fontWeight: '600',
                    color: story.status === 'Tamat' ? '#15803d' : '#b45309'
                  }}>
                    {story.status}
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