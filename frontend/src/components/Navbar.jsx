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
          FiksiKita<span className="brand-dot"></span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Katalog Cerita</Link>
          <Link to="/create-story">Tulis Karya</Link>
        </nav>

        <div className="search-bar">
          <span style={{ color: '#8a817c', fontSize: '13px' }}>⌕</span>
          <input
            type="text"
            placeholder="Cari judul, penulis, atau genre..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
      </div>

      <div className="nav-right">
        {user ? (
          <>
            <span style={{ fontSize: '13.5px', fontWeight: '600', color: '#57534e' }}>
              @{user.username}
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
              <button className="btn-primary">Daftar</button>
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;