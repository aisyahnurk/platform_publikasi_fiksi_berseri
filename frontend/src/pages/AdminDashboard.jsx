import { useState } from 'react';
import { Link } from 'react-router-dom';

function AdminDashboard({
  stories = [],
  onDeleteStory,
  genres = [],
  onAddGenre,
  onDeleteGenre,
  users = [],
  onToggleUserStatus,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState('stories');
  const [newGenre, setNewGenre] = useState('');
  const [storySearch, setStorySearch] = useState('');

  const totalChapters = stories.reduce((sum, s) => sum + (s.chapters?.length || 0), 0);
  const activeUsers = users.filter((u) => u.status === 'Aktif').length;

  const filteredStories = stories.filter(
    (s) =>
      (s.title || '').toLowerCase().includes(storySearch.toLowerCase()) ||
      (s.author || '').toLowerCase().includes(storySearch.toLowerCase())
  );

  const handleGenreSubmit = (e) => {
    e.preventDefault();
    const cleaned = newGenre.trim();
    if (!cleaned || genres.includes(cleaned)) return;
    onAddGenre && onAddGenre(cleaned);
    setNewGenre('');
  };

  return (
    <div>
      {/* Top Bar */}
      <div className="topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{
            width: '9px',
            height: '9px',
            borderRadius: '50%',
            background: '#6d2e2e',
            display: 'inline-block'
          }} />
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#2d2926' }}>
            Ruang Moderasi & Kurasi
          </span>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <Link to="/">
            <button type="button" className="btn-outline">
              ← Kembali ke Perpustakaan
            </button>
          </Link>
          <button
            type="button"
            onClick={onLogout}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: '1px solid #e0bcbc',
              background: '#f9ecec',
              color: '#6d2e2e',
              fontSize: '13px',
              fontWeight: '600'
            }}
          >
            Keluar
          </button>
        </div>
      </div>

      {/* Editorial Hero Banner Admin */}
      <div style={{
        background: 'linear-gradient(125deg, #2b4640 0%, #1f332e 55%, #4a2323 100%)',
        borderRadius: '18px',
        padding: '30px 36px',
        color: '#fcfbf9',
        marginBottom: '22px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        border: '1px solid #223833'
      }}>
        <div>
          <span style={{
            fontSize: '10.5px',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#e6d8c3',
            fontWeight: '600'
          }}>
            Administrator Console • FiksiKita
          </span>
          <h1 style={{ fontSize: '34px', fontWeight: '700', margin: '6px 0 6px' }}>
            Meja Kurasi & Moderasi
          </h1>
          <p style={{ fontSize: '13.5px', color: '#d6e4e0', maxWidth: '500px' }}>
            Jaga kualitas katalog fiksi berseri, tinjau karya terbaru, serta kelola komunitas penulis dan kategori genre dalam satu panel terpadu.
          </p>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          borderRadius: '14px',
          padding: '14px 20px',
          textAlign: 'right'
        }}>
          <div style={{ fontSize: '11px', color: '#d6e4e0', letterSpacing: '0.08em' }}>STATUS PLATFORM</div>
          <div style={{ fontSize: '16px', fontWeight: '700', color: '#fcfbf9', marginTop: '2px' }}>
            ● Normal & Aktif
          </div>
          <div style={{ fontSize: '11.5px', color: '#e6d8c3', marginTop: '4px' }}>
            {activeUsers} penulis aktif
          </div>
        </div>
      </div>

      {/* 4 Kartu Statistik Editorial */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {[
          { label: 'Total Karya Terbit', value: stories.length, sub: 'Semua genre aktif', accent: '#2b4640' },
          { label: 'Total Bab Naskah', value: totalChapters, sub: 'Siap dibaca publik', accent: '#3b322c' },
          { label: 'Pengguna Terdaftar', value: users.length, sub: `${activeUsers} akun aktif`, accent: '#c68b38' },
          { label: 'Kategori Genre', value: genres.length, sub: 'Terpasang di rak', accent: '#6d2e2e' },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: '#ffffff',
              border: '1px solid #e5dfd5',
              borderLeft: `4px solid ${stat.accent}`,
              borderRadius: '12px',
              padding: '18px 20px',
              boxShadow: '0 4px 14px rgba(45, 41, 38, 0.03)'
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.07em', color: '#968e85' }}>
              {stat.label}
            </div>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '36px',
              fontWeight: '700',
              color: '#2d2926',
              lineHeight: '1.1',
              margin: '6px 0 4px'
            }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '12px', color: '#6b635b' }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Tab Navigasi Panel Admin */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '18px',
        flexWrap: 'wrap'
      }}>
        {[
          { id: 'stories', label: `Moderasi Cerita (${stories.length})` },
          { id: 'users', label: `Manajemen Pengguna (${users.length})` },
          { id: 'genres', label: `Kategori Genre (${genres.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '9px 18px',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: '600',
              border: activeTab === tab.id ? '1px solid #2b4640' : '1px solid #e5dfd5',
              background: activeTab === tab.id ? '#2b4640' : '#f6f3ec',
              color: activeTab === tab.id ? '#fcfbf9' : '#6b635b',
              transition: 'all 0.2s'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: MODERASI CERITA */}
      {activeTab === 'stories' && (
        <div className="bento-box" style={{ padding: '24px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '18px'
          }}>
            <div className="bento-title" style={{ marginBottom: 0 }}>
              <span>Katalog Cerita Terpublikasi</span>
            </div>
            <input
              type="text"
              placeholder="Cari judul atau penulis..."
              value={storySearch}
              onChange={(e) => setStorySearch(e.target.value)}
              className="form-control"
              style={{ width: '250px', padding: '8px 14px', background: '#ffffff' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredStories.map((story) => (
              <div
                key={story.id}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e5dfd5',
                  borderRadius: '12px',
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '14px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: '240px' }}>
                  <div
                    className="mini-cover"
                    style={{
                      background: story.coverColor,
                      width: '48px',
                      height: '68px',
                      padding: '6px'
                    }}
                  >
                    <span style={{ fontSize: '7px', opacity: 0.85 }}>{story.genre}</span>
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                      <span style={{ fontWeight: '700', fontSize: '15px', color: '#2d2926' }}>
                        {story.title}
                      </span>
                      <span className="tag-badge">{story.genre}</span>
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#6b635b' }}>
                      oleh <strong>@{story.author}</strong> • {story.chapters?.length || 0} bab • {story.reads} dibaca
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <Link to={`/story/${story.id}`}>
                    <button type="button" className="btn-outline" style={{ padding: '7px 14px', fontSize: '12.5px' }}>
                      Tinjau Karya
                    </button>
                  </Link>
                  <button
                    type="button"
                    onClick={() => onDeleteStory && onDeleteStory(story.id)}
                    style={{
                      padding: '7px 14px',
                      fontSize: '12.5px',
                      borderRadius: '8px',
                      border: '1px solid #e0bcbc',
                      background: '#f9ecec',
                      color: '#6d2e2e',
                      fontWeight: '600'
                    }}
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}

            {filteredStories.length === 0 && (
              <div style={{ textAlign: 'center', padding: '32px', color: '#968e85', fontSize: '13.5px' }}>
                Tidak ada cerita yang cocok dengan pencarianmu.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: MANAJEMEN PENGGUNA */}
      {activeTab === 'users' && (
        <div className="bento-box" style={{ padding: '24px' }}>
          <div className="bento-title">
            <span>Daftar Akun Penulis & Pembaca</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {users.map((u) => (
              <div
                key={u.id}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e5dfd5',
                  borderRadius: '12px',
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: u.status === 'Aktif' ? '#2b4640' : '#6d2e2e',
                    color: '#fcfbf9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '18px',
                    fontWeight: '700',
                    textTransform: 'uppercase'
                  }}>
                    {(u.username || 'U').charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '14.5px', color: '#2d2926' }}>
                      @{u.username}
                    </div>
                    <div style={{ fontSize: '12px', color: '#968e85' }}>
                      {u.email} • Bergabung {u.joined} • {u.storiesCount} karya
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span
                    className="tag-badge"
                    style={{
                      background: u.status === 'Aktif' ? '#e3ebe8' : '#f9ecec',
                      color: u.status === 'Aktif' ? '#2b4640' : '#6d2e2e'
                    }}
                  >
                    ● {u.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleUserStatus && onToggleUserStatus(u.id)}
                    className="btn-outline"
                    style={{ padding: '6px 14px', fontSize: '12.5px' }}
                  >
                    {u.status === 'Aktif' ? 'Tangguhkan Akun' : 'Aktifkan Kembali'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: KELOLA KATEGORI GENRE */}
      {activeTab === 'genres' && (
        <div className="bento-box" style={{ padding: '24px' }}>
          <div className="bento-title">
            <span>Kelola Kategori & Label Rak</span>
          </div>

          <form onSubmit={handleGenreSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px', maxWidth: '460px' }}>
            <input
              type="text"
              className="form-control"
              style={{ background: '#ffffff' }}
              placeholder="Contoh: Slice of Life, Thriller..."
              value={newGenre}
              onChange={(e) => setNewGenre(e.target.value)}
            />
            <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>
              + Tambah Genre
            </button>
          </form>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
            gap: '12px'
          }}>
            {genres.map((g) => (
              <div
                key={g}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e5dfd5',
                  borderRadius: '10px',
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <span style={{ fontWeight: '600', fontSize: '13.5px', color: '#2d2926' }}>{g}</span>
                <button
                  type="button"
                  onClick={() => onDeleteGenre && onDeleteGenre(g)}
                  style={{
                    background: '#f9ecec',
                    border: 'none',
                    color: '#6d2e2e',
                    borderRadius: '6px',
                    width: '24px',
                    height: '24px',
                    fontWeight: '700',
                    fontSize: '14px'
                  }}
                  title="Hapus genre"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;