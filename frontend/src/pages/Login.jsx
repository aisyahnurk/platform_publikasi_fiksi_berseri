import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { login } from '../api';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(username.trim(), password);
      const { data } = await api.get('/auth/me');
      onLogin(data);
      navigate(data.role === 'admin' ? '/admin' : '/');
    } catch {
      alert('Login gagal. Cek username, password, dan backend.');
    }
  };

  return (
    <div className="auth-wrapper">
      {/* Bagian Kiri: Editorial Showcase */}
      <div className="auth-showcase">
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', fontWeight: '800' }}>
          FiksiKita<span style={{ color: '#fbbf24' }}>.</span>
        </div>

        <div>
          <span className="hero-eyebrow">Kurasi Fiksi Berseri & Web Novel</span>
          <h1>Setiap Bab Menyimpan Dunia Baru.</h1>
          <p>
            Ruang baca yang tenang dan elegan untuk menikmati karya fiksi berseri, Alternate Universe, serta menerbitkan tulisan terbaikmu.
          </p>

          <div className="auth-floating-cards">
            <div className="mini-book-preview">
              <div style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#fbbf24', marginBottom: '8px' }}>
                PILIHAN REDAKSI
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: '700', fontSize: '16px', marginBottom: '6px' }}>
                Senja di Peron 3
              </div>
              <div style={{ fontSize: '12px', color: '#d6d3d1' }}>124K Pembaca • 18.5K Vote</div>
            </div>

            <div className="mini-book-preview">
              <div style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#fbbf24', marginBottom: '8px' }}>
                KARYA TAMAT
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: '700', fontSize: '16px', marginBottom: '6px' }}>
                Algoritma Takdir
              </div>
              <div style={{ fontSize: '12px', color: '#d6d3d1' }}>89.2K Pembaca • 12.1K Vote</div>
            </div>
          </div>
        </div>

        <div style={{ fontSize: '12.5px', color: '#a8a29e' }}>
          © 2026 FiksiKita Literary Platform
        </div>
      </div>

      {/* Bagian Kanan: Form Login */}
      <div className="auth-form-side">
        <div className="auth-card-modern">
          <div style={{ marginBottom: '28px' }}>
            <span className="tag-badge" style={{ marginBottom: '12px' }}>Akses Pembaca & Penulis</span>
            <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '6px' }}>Selamat Datang</h2>
            <p style={{ fontSize: '14px', color: '#57534e' }}>
              Masuk untuk melanjutkan bacaan atau mengelola naskahmu.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                className="form-control"
                placeholder="Masukkan username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Kata Sandi</label>
              <input
                type={showPass ? 'text' : 'password'}
                className="form-control"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="btn-outline"
                style={{ marginTop: '8px' }}
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? 'Sembunyikan sandi' : 'Lihat sandi'}
              </button>
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', padding: '13px', fontSize: '14.5px', marginTop: '6px' }}
            >
              Masuk ke Perpustakaan
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '13.5px', marginTop: '26px', color: '#57534e' }}>
            Belum memiliki akun?{' '}
            <Link to="/register" style={{ color: '#7c2d12', fontWeight: '700' }}>
              Daftar Sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;