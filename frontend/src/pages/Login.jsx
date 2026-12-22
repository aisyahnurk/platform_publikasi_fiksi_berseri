import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = {
      username: username.trim() || (role === 'admin' ? 'admin_fiksikita' : 'aisyah'),
      role,
    };
    onLogin(userData);
    navigate(role === 'admin' ? '/admin' : '/');
  };

  const handleDemoUser = () => {
    onLogin({ username: 'aisyah', role: 'user' });
    navigate('/');
  };

  const handleDemoAdmin = () => {
    onLogin({ username: 'admin_fiksikita', role: 'admin' });
    navigate('/admin');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: '1.15fr 1fr',
      background: '#fcfbf9'
    }}>
      {/* SISI KIRI: SHOWCASE EDITORIAL */}
      <div style={{
        background: 'linear-gradient(155deg, #2b4640 0%, #1e322e 55%, #3b322c 100%)',
        color: '#fcfbf9',
        padding: '56px 64px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Dekorasi lingkaran halus */}
        <div style={{
          position: 'absolute',
          top: '-80px',
          right: '-80px',
          width: '280px',
          height: '280px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.04)'
        }} />

        <div>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '64px' }}>
            <span style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '28px',
              fontWeight: '700',
              letterSpacing: '0.01em'
            }}>
              FiksiKita
            </span>
            <span style={{
              fontSize: '10px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              padding: '3px 8px',
              borderRadius: '99px',
              background: 'rgba(255,255,255,0.12)',
              color: '#e6d8c3'
            }}>
              Editorial v2.0
            </span>
          </div>

          <span style={{
            fontSize: '11px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#c6d8d3',
            fontWeight: '600'
          }}>
            Tasteful Neutral • Reading Companion
          </span>

          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '46px',
            fontWeight: '700',
            lineHeight: '1.12',
            marginTop: '12px',
            marginBottom: '18px',
            maxWidth: '500px'
          }}>
            Ruang Tenang untuk Membaca & Merangkai Cerita.
          </h1>

          <p style={{
            fontSize: '14.5px',
            color: '#d6e4e0',
            lineHeight: '1.75',
            maxWidth: '450px'
          }}>
            Platform publikasi fiksi berseri dengan nuansa perpustakaan klasik. Kelola daftar bacaan, pantau progres tiap bab, dan terbitkan karyamu tanpa distraksi.
          </p>

          {/* 2 Kartu Role Preview */}
          <div style={{ display: 'flex', gap: '14px', marginTop: '36px', flexWrap: 'wrap' }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderRadius: '14px',
              padding: '16px 18px',
              width: '205px'
            }}>
              <div style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#e6d8c3', fontWeight: '700' }}>
                AKUN PEMBACA & PENULIS
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '700', marginTop: '4px' }}>
                User Studio
              </div>
              <div style={{ fontSize: '12px', color: '#c6d8d3', marginTop: '4px', lineHeight: '1.5' }}>
                Baca, tulis karya, vote bab, dan simpan TBR list.
              </div>
            </div>

            <div style={{
              background: 'rgba(109, 46, 46, 0.35)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderRadius: '14px',
              padding: '16px 18px',
              width: '205px'
            }}>
              <div style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#f3d8d8', fontWeight: '700' }}>
                AKUN MODERATOR
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '700', marginTop: '4px' }}>
                Panel Admin
              </div>
              <div style={{ fontSize: '12px', color: '#e8d3d3', marginTop: '4px', lineHeight: '1.5' }}>
                Kurasi cerita, kelola kategori genre & pengguna.
              </div>
            </div>
          </div>
        </div>

        <div style={{ fontSize: '12px', color: '#a8bfb9', marginTop: '40px' }}>
          “Setiap cerita yang baik berhak mendapatkan ruang baca yang tenang.”
        </div>
      </div>

      {/* SISI KANAN: FORM LOGIN */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 28px',
        background: '#f4f1ea'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '420px',
          background: '#ffffff',
          padding: '40px 36px',
          borderRadius: '20px',
          border: '1px solid #e5dfd5',
          boxShadow: '0 14px 36px rgba(45, 41, 38, 0.06)'
        }}>
          <div style={{ marginBottom: '24px' }}>
            <span className="tag-badge" style={{ marginBottom: '10px' }}>Masuk ke Akun</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '34px', fontWeight: '700', color: '#2d2926', lineHeight: '1.15' }}>
              Selamat Datang Kembali
            </h2>
            <p style={{ fontSize: '13.5px', color: '#6b635b', marginTop: '6px' }}>
              Pilih peran dan masuk untuk melanjutkan ke FiksiKita.
            </p>
          </div>

          {/* Toggle Role Pill */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6px',
            background: '#f6f3ec',
            padding: '5px',
            borderRadius: '10px',
            border: '1px solid #e5dfd5',
            marginBottom: '20px'
          }}>
            <button
              type="button"
              onClick={() => setRole('user')}
              style={{
                padding: '8px',
                borderRadius: '7px',
                border: 'none',
                fontSize: '12.5px',
                fontWeight: '600',
                background: role === 'user' ? '#2b4640' : 'transparent',
                color: role === 'user' ? '#fcfbf9' : '#6b635b',
                transition: 'all 0.2s'
              }}
            >
              User
            </button>
            <button
              type="button"
              onClick={() => setRole('admin')}
              style={{
                padding: '8px',
                borderRadius: '7px',
                border: 'none',
                fontSize: '12.5px',
                fontWeight: '600',
                background: role === 'admin' ? '#6d2e2e' : 'transparent',
                color: role === 'admin' ? '#fcfbf9' : '#6b635b',
                transition: 'all 0.2s'
              }}
            >
              Admin
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                className="form-control"
                placeholder={role === 'admin' ? 'Contoh: admin_fiksikita' : 'Contoh: aisyah'}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label style={{ marginBottom: 0 }}>Password</label>
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    fontSize: '11.5px',
                    color: '#2b4640',
                    fontWeight: '600'
                  }}
                >
                  {showPass ? 'Sembunyikan' : 'Tampilkan'}
                </button>
              </div>
              <input
                type={showPass ? 'text' : 'password'}
                className="form-control"
                placeholder="Masukkan password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{
                width: '100%',
                padding: '11px',
                marginTop: '6px',
                background: role === 'admin' ? '#6d2e2e' : '#2b4640',
                borderColor: role === 'admin' ? '#6d2e2e' : '#2b4640'
              }}
            >
              Masuk sebagai {role === 'admin' ? 'Admin' : 'User'} →
            </button>
          </form>

          {/* Akses Cepat Demo */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            margin: '20px 0 14px',
            fontSize: '11px',
            color: '#968e85'
          }}>
            <div style={{ flex: 1, height: '1px', background: '#e5dfd5' }} />
            <span>atau coba demo cepat</span>
            <div style={{ flex: 1, height: '1px', background: '#e5dfd5' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <button
              type="button"
              onClick={handleDemoUser}
              className="btn-outline"
              style={{ fontSize: '12px', fontWeight: '600', padding: '9px' }}
            >
              Demo User
            </button>
            <button
              type="button"
              onClick={handleDemoAdmin}
              style={{
                fontSize: '12px',
                fontWeight: '600',
                padding: '9px',
                borderRadius: '8px',
                border: '1px solid #e4c5c5',
                background: '#f9ecec',
                color: '#6d2e2e'
              }}
            >
              Demo Admin
            </button>
          </div>

          <p style={{ textAlign: 'center', fontSize: '13px', color: '#6b635b', marginTop: '22px' }}>
            Belum punya akun?{' '}
            <Link to="/register" style={{ color: '#2b4640', fontWeight: '700' }}>
              Buat akun baru
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;