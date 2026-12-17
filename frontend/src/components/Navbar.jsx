import { Link, useLocation } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div>
        {/* Window Dots ala Notion Template */}
        <div className="window-dots">
          <span className="dot" style={{ background: '#e06c53' }}></span>
          <span className="dot" style={{ background: '#e5b54f' }}></span>
          <span className="dot" style={{ background: '#68a678' }}></span>
        </div>

        {/* Nama Platform */}
        <Link to="/" className="sidebar-brand">
          <span>FiksiKita</span>
          <span style={{ fontSize: '11px', fontFamily: 'Plus Jakarta Sans', color: '#968e85', fontWeight: '500' }}>
            v2.0
          </span>
        </Link>

        {/* Menu Navigasi */}
        <div className="sidebar-section-label">Ruang Baca</div>
        <nav className="sidebar-menu">
          <Link to="/" className={`sidebar-item ${location.pathname === '/' ? 'active' : ''}`}>
            <span>⊞</span> Dashboard & Rak
          </Link>
          <a href="#my-library" className="sidebar-item">
            <span>▤</span> Koleksi Cerita
          </a>
          <a href="#currently-reading" className="sidebar-item">
            <span>◔</span> Sedang Dibaca
          </a>
          <a href="#tbr-list" className="sidebar-item">
            <span>☑</span> Daftar TBR (Nanti)
          </a>
        </nav>

        <div className="sidebar-section-label" style={{ marginTop: '14px' }}>Studio Penulis</div>
        <nav className="sidebar-menu">
          <Link
            to="/create-story"
            className={`sidebar-item ${location.pathname === '/create-story' ? 'active' : ''}`}
          >
            <span>✎</span> Tulis Karya Baru
          </Link>
        </nav>

        {/* Kartu Dekorasi Buku */}
        <div className="sidebar-illustration-card">
          <div style={{ fontSize: '26px', marginBottom: '6px' }}>📖</div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: '700', fontSize: '15px' }}>
            Target Baca 2026
          </div>
          <p style={{ fontSize: '11.5px', color: '#6b635b', marginTop: '2px' }}>
            12 / 24 Cerita Selesai
          </p>
        </div>
      </div>

      {/* Info Akun di Bawah Sidebar */}
      <div style={{ paddingTop: '14px', borderTop: '1px solid #e5dfd5' }}>
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#2d2926' }}>@{user.username}</div>
              <div style={{ fontSize: '11px', color: '#968e85' }}>Pembaca & Penulis</div>
            </div>
            <button onClick={onLogout} className="btn-outline" style={{ padding: '5px 10px', fontSize: '12px' }}>
              Keluar
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

export default Navbar;