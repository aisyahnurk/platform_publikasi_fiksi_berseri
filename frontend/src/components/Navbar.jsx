import { Link, useLocation } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  const location = useLocation();
  const isAdmin = user?.role === 'admin';

  return (
    <aside className="sidebar">
      <div>
        <div className="window-dots">
          <span className="dot" style={{ background: '#e06c53' }}></span>
          <span className="dot" style={{ background: '#e5b54f' }}></span>
          <span className="dot" style={{ background: '#68a678' }}></span>
        </div>

        <Link to="/" className="sidebar-brand">
          <span>FiksiKita</span>
          <span style={{ fontSize: '11px', fontFamily: 'Plus Jakarta Sans', color: '#968e85', fontWeight: '500' }}>
            {isAdmin ? 'ADMIN' : 'v2.0'}
          </span>
        </Link>

        {/* Menu Khusus Admin */}
        {isAdmin && (
          <>
            <div className="sidebar-section-label">Administrator</div>
            <nav className="sidebar-menu" style={{ marginBottom: '12px' }}>
              <Link
                to="/admin"
                className={`sidebar-item ${location.pathname === '/admin' ? 'active' : ''}`}
                style={{ color: '#6d2e2e' }}
              >
                <span>🛡</span> Panel Admin
              </Link>
            </nav>
          </>
        )}

        <div className="sidebar-section-label">Ruang Baca</div>
        <nav className="sidebar-menu">
          <Link to="/" className={`sidebar-item ${location.pathname === '/' ? 'active' : ''}`}>
            <span>⊞</span> Dashboard & Rak
          </Link>
          <a href="/#my-library" className="sidebar-item">
            <span>▤</span> Koleksi Cerita
          </a>
          <a href="/#currently-reading" className="sidebar-item">
            <span>◔</span> Sedang Dibaca
          </a>
          <a href="/#tbr-list" className="sidebar-item">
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

        <div className="sidebar-illustration-card">
          <div style={{ fontSize: '26px', marginBottom: '6px' }}>{isAdmin ? '⚙️' : '📖'}</div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: '700', fontSize: '15px' }}>
            {isAdmin ? 'Mode Moderator' : 'Target Baca 2026'}
          </div>
          <p style={{ fontSize: '11.5px', color: '#6b635b', marginTop: '2px' }}>
            {isAdmin ? 'Akses penuh manajemen' : '12 / 24 Cerita Selesai'}
          </p>
        </div>
      </div>

      {/* Info Akun */}
      <div style={{ paddingTop: '14px', borderTop: '1px solid #e5dfd5' }}>
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#2d2926' }}>@{user.username}</div>
              <div style={{ fontSize: '11px', color: isAdmin ? '#6d2e2e' : '#968e85', fontWeight: isAdmin ? '600' : '400' }}>
                {isAdmin ? 'Administrator' : 'Pembaca & Penulis'}
              </div>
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