import { useState } from 'react';
import { Link } from 'react-router-dom';

const GENRES = ['Semua', 'AU', 'Romance', 'Sci-Fi', 'Misteri', 'Fantasi'];

function Home({ stories, searchQuery, setSearchQuery }) {
  const [selectedGenre, setSelectedGenre] = useState('Semua');
  const [tbrItems, setTbrItems] = useState([
    { id: 1, title: 'Senja di Peron 3', author: 'aisyahnurk', genre: 'AU', done: true },
    { id: 2, title: 'Algoritma Takdir', author: 'nadia_writes', genre: 'Sci-Fi', done: false },
    { id: 3, title: 'Kopi Pagi di Sudut Karanganyar', author: 'bintang_senja', genre: 'Romance', done: false },
  ]);

  const toggleTbr = (id) => {
    setTbrItems(tbrItems.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  };

  const filteredStories = stories.filter((story) => {
    const matchGenre = selectedGenre === 'Semua' || story.genre === selectedGenre;
    const matchSearch =
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchGenre && matchSearch;
  });

  return (
    <div>
      {/* Top Bar Pencarian & Tombol Aksi */}
      <div className="topbar">
        <div className="search-pill">
          <span style={{ color: '#968e85', fontSize: '13px' }}>⌕</span>
          <input
            type="text"
            placeholder="Cari judul cerita atau penulis..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to="/create-story">
            <button className="btn-primary">+ Tulis Karya Baru</button>
          </Link>
        </div>
      </div>

      {/* Header Banner Hijau Teal ala Referensi */}
      <div className="bento-banner">
        <div>
          <span className="bento-banner-eyebrow">Tasteful Neutral • Reading Companion</span>
          <h1>Perpustakaan Fiksi Berseri</h1>
          <p style={{ fontSize: '14px', color: '#d6e4e0', maxWidth: '500px' }}>
            Kelola daftar bacaan web novel, pantau progres tiap bab, dan terbitkan karya fiksi berserimu dalam satu ruang yang tenang.
          </p>
        </div>
        <div style={{ fontSize: '54px', opacity: 0.9 }}>📚</div>
      </div>

      {/* BARIS 1: CURRENTLY READING + READING PROGRESS */}
      <div id="currently-reading" className="bento-row-top">
        {/* Kiri: Currently Reading */}
        <div className="bento-box">
          <div className="bento-title">
            <span>Sedang Dibaca (Currently Reading)</span>
            <span style={{ color: '#968e85', fontWeight: '500' }}>2 Aktif</span>
          </div>

          <div className="reading-pair">
            {stories.slice(0, 2).map((item, idx) => (
              <Link to={`/story/${item.id}`} key={item.id} className="reading-item-card">
                <div className="mini-cover" style={{ background: item.coverColor }}>
                  <span style={{ fontSize: '8px', opacity: 0.85 }}>{item.genre}</span>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '11px', fontWeight: '700', lineHeight: '1.15' }}>
                    {item.title}
                  </span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: '700', marginBottom: '2px' }}>{item.title}</div>
                  <div style={{ fontSize: '11.5px', color: '#968e85', marginBottom: '6px' }}>@{item.author}</div>
                  <div style={{ fontSize: '11px', color: '#2b4640', fontWeight: '600', marginBottom: '4px' }}>
                    {idx === 0 ? '65% selesai' : '40% selesai'}
                  </div>
                  <div style={{ height: '5px', background: '#eae4d7', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{ width: idx === 0 ? '65%' : '40%', height: '100%', background: '#2b4640' }} />
                  </div>
                  <div style={{ color: '#c68b38', fontSize: '11px', marginTop: '4px' }}>★★★★★</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Kanan: Reading Progress */}
        <div className="bento-box">
          <div className="bento-title">
            <span>Progres Membaca</span>
          </div>

          <div style={{ background: '#ffffff', border: '1px solid #e5dfd5', borderRadius: '10px', padding: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '600', marginBottom: '8px' }}>
              <span>Tantangan Baca 2026</span>
              <span style={{ color: '#2b4640' }}>12 / 24 Buku</span>
            </div>
            <div style={{ height: '8px', background: '#eae4d7', borderRadius: '99px', overflow: 'hidden', marginBottom: '14px' }}>
              <div style={{ width: '50%', height: '100%', background: '#2b4640' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', textAlign: 'center' }}>
              <div style={{ background: '#f6f3ec', padding: '8px', borderRadius: '8px' }}>
                <div style={{ fontWeight: '700', fontSize: '15px' }}>148</div>
                <div style={{ fontSize: '10px', color: '#968e85' }}>BAB DIBACA</div>
              </div>
              <div style={{ background: '#f6f3ec', padding: '8px', borderRadius: '8px' }}>
                <div style={{ fontWeight: '700', fontSize: '15px' }}>{stories.length}</div>
                <div style={{ fontSize: '10px', color: '#968e85' }}>KOLEKSI</div>
              </div>
              <div style={{ background: '#f6f3ec', padding: '8px', borderRadius: '8px' }}>
                <div style={{ fontWeight: '700', fontSize: '15px' }}>4.9</div>
                <div style={{ fontSize: '10px', color: '#968e85' }}>RATING</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BARIS 2: MY LIBRARY GALLERY (RAK CERITA UTAMA) */}
      <div id="my-library" className="bento-box">
        <div className="bento-title">
          <span>Rak Perpustakaan & Katalog Cerita (My Library)</span>
          <span style={{ color: '#968e85', fontWeight: '500' }}>{filteredStories.length} karya</span>
        </div>

        {/* Filter Genre */}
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

        {/* Grid Sampul Buku */}
        <div className="library-grid">
          {filteredStories.map((story) => (
            <Link to={`/story/${story.id}`} key={story.id} className="library-book-tile">
              <div className="book-cover" style={{ background: story.coverColor }}>
                <span style={{ fontSize: '9.5px', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.85 }}>
                  {story.genre}
                </span>
                <span className="book-cover-title">{story.title}</span>
              </div>

              <div style={{ fontSize: '13.5px', fontWeight: '700', color: '#2d2926', marginBottom: '2px' }}>
                {story.title}
              </div>
              <div style={{ fontSize: '11.5px', color: '#968e85', marginBottom: '8px' }}>
                @{story.author}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <span className="tag-badge">{story.genre}</span>
                <span style={{ fontSize: '11px', color: '#6b635b' }}>{story.chapters.length} bab</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* BARIS 3: TBR LIST TABLE + QUICK LINKS */}
      <div id="tbr-list" className="bento-row-bottom">
        {/* Kiri: TBR List Table */}
        <div className="bento-box">
          <div className="bento-title">
            <span>Daftar Baca Nanti (TBR List)</span>
          </div>

          <table className="tbr-table">
            <thead>
              <tr>
                <th>Judul Cerita</th>
                <th>Penulis</th>
                <th>Genre</th>
                <th>Selesai</th>
              </tr>
            </thead>
            <tbody>
              {tbrItems.map((item) => (
                <tr key={item.id}>
                  <td style={{ fontWeight: '600', textDecoration: item.done ? 'line-through' : 'none', color: item.done ? '#968e85' : '#2d2926' }}>
                    {item.title}
                  </td>
                  <td style={{ color: '#6b635b' }}>@{item.author}</td>
                  <td><span className="tag-badge">{item.genre}</span></td>
                  <td>
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => toggleTbr(item.id)}
                      style={{ accentColor: '#2b4640', width: '15px', height: '15px', cursor: 'pointer' }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Kanan: Quick Links & Resources */}
        <div className="bento-box">
          <div className="bento-title">
            <span>Akses Cepat & Studio</span>
          </div>

          <Link to="/create-story" className="quick-link-pill" style={{ background: '#2b4640' }}>
            + Tulis Karya Baru
          </Link>
          <button
            type="button"
            onClick={() => setSelectedGenre('AU')}
            className="quick-link-pill"
            style={{ background: '#6d2e2e' }}
          >
            Koleksi AU Pilihan
          </button>
          <button
            type="button"
            onClick={() => setSelectedGenre('Romance')}
            className="quick-link-pill"
            style={{ background: '#592525' }}
          >
            Rekomendasi Romance
          </button>
          <button
            type="button"
            onClick={() => setSelectedGenre('Semua')}
            className="quick-link-pill"
            style={{ background: '#3b322c' }}
          >
            Tampilkan Semua Rak
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;