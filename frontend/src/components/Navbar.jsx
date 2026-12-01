import { Link, useNavigate } from 'react-router-dom';

function Navbar({ searchQuery, setSearchQuery, user, onLogout }) {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand-logo">
          <span>📖</span> FiksiKita
        </Link>

        <nav className="nav-links">
          <Link to="/">Jelajah</Link>
          <Link to="/create-story">+ Tulis Cerita</Link>
        </nav>

        <div className="search-bar">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Cari judul cerita atau penulis..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
      </div>

      <div className="nav-right">
        {user ? (
          <>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#3f3f46' }}>
              Halo, @{user.username}
            </span>
            <button onClick={onLogout} className="btn-outline">
              Keluar
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              <button className="btn-outline">Masuk</button>
            </Link>
            <Link to="/register">
              <button className="btn-primary">Daftar Gratis</button>
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;