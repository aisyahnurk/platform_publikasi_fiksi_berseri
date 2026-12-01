import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const username = email.split('@')[0];
    onLogin({ username, email });
    navigate('/');
  };

  return (
    <div className="auth-box">
      <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '6px' }}>Masuk ke FiksiKita</h2>
      <p style={{ fontSize: '14px', color: '#71717a', marginBottom: '24px' }}>
        Lanjutkan membaca dan menulis cerita favoritmu.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email atau Username</label>
          <input
            type="email"
            className="form-control"
            placeholder="contoh@email.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Kata Sandi</label>
          <input
            type="password"
            className="form-control"
            placeholder="••••••••"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px', marginTop: '8px' }}>
          Masuk Sekarang
        </button>
      </form>

      <p style={{ textAlign: 'center', fontSize: '14px', marginTop: '20px', color: '#71717a' }}>
        Belum punya akun?{' '}
        <Link to="/register" style={{ color: '#ff500a', fontWeight: '700' }}>
          Daftar di sini
        </Link>
      </p>
    </div>
  );
}

export default Login;