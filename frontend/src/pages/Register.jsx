import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { login } from '../api';

function Register({ onLogin }) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Konfirmasi password tidak cocok.');
      return;
    }

    const cleanUsername = username.trim().toLowerCase();
    const cleanEmail = email.trim();
    const cleanName = name.trim();

    setError('');
    setSubmitting(true);

    try {
      await api.post('/auth/register', {
        username: cleanUsername,
        email: cleanEmail,
        password,
      });
      await login(cleanUsername, password);
      onLogin({
        username: cleanUsername,
        name: cleanName,
        email: cleanEmail,
        role: 'user',
      });
      navigate('/');
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(
        typeof detail === 'string'
          ? detail
          : 'Pendaftaran gagal, cek isian kamu.'
      );
    } finally {
      setSubmitting(false);
    }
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
        background: 'linear-gradient(155deg, #3b322c 0%, #2b4640 60%, #1e322e 100%)',
        color: '#fcfbf9',
        padding: '56px 64px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '64px' }}>
            <span style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '28px',
              fontWeight: '700'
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
            color: '#e6d8c3',
            fontWeight: '600'
          }}>
            Bergabung Sebagai Penulis & Pembaca
          </span>

          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '46px',
            fontWeight: '700',
            lineHeight: '1.12',
            marginTop: '12px',
            marginBottom: '18px',
            maxWidth: '480px'
          }}>
            Mulai Perjalanan Literasimu Hari Ini.
          </h1>

          <p style={{
            fontSize: '14.5px',
            color: '#d6e4e0',
            lineHeight: '1.75',
            maxWidth: '440px'
          }}>
            Buat akun gratis untuk menyimpan rak buku pribadi, mencatat progres bacaan harian, dan menerbitkan bab pertamamu ke komunitas pembaca.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '32px' }}>
            {[
              'Rak perpustakaan pribadi & daftar baca nanti (TBR List)',
              'Mode baca nyaman dengan pengaturan huruf & tema gelap',
              'Studio penulis lengkap dengan pratinjau sampul buku',
            ].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', color: '#e6d8c3' }}>
                <span>✦</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ fontSize: '12px', color: '#a8bfb9', marginTop: '40px' }}>
          © 2026 FiksiKita — Ruang Baca & Publikasi Fiksi Berseri
        </div>
      </div>

      {/* SISI KANAN: FORM DAFTAR */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 28px',
        background: '#f4f1ea'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '430px',
          background: '#ffffff',
          padding: '38px 36px',
          borderRadius: '20px',
          border: '1px solid #e5dfd5',
          boxShadow: '0 14px 36px rgba(45, 41, 38, 0.06)'
        }}>
          <div style={{ marginBottom: '22px' }}>
            <span className="tag-badge" style={{ marginBottom: '10px' }}>Pendaftaran Gratis</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '34px', fontWeight: '700', color: '#2d2926', lineHeight: '1.15' }}>
              Buat Akun Baru
            </h2>
            <p style={{ fontSize: '13.5px', color: '#6b635b', marginTop: '6px' }}>
              Lengkapi data singkat di bawah untuk mulai menggunakan FiksiKita.
            </p>
          </div>

          {error && (
            <div style={{
              background: '#f9ecec',
              border: '1px solid #e4c5c5',
              color: '#6d2e2e',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '12.5px',
              marginBottom: '16px',
              fontWeight: '600'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label>Nama Lengkap</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Aisyah Nur"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="aisyahnurk"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Min. 6 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Konfirmasi</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Ulangi password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={submitting}
              style={{ width: '100%', padding: '11px', marginTop: '6px' }}
            >
              {submitting ? 'Mendaftarkan...' : 'Daftar & Masuk ke FiksiKita →'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '13px', color: '#6b635b', marginTop: '22px' }}>
            Sudah punya akun?{' '}
            <Link to="/login" style={{ color: '#2b4640', fontWeight: '700' }}>
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;