import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register({ onLogin }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ username, email });
    navigate('/');
  };

  return (
    <div className="auth-box">
      <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '6px' }}>Buat Akun Baru</h2>
      <p style={{ fontSize: '14px', color: '#71717a', marginBottom: '24px' }}>
        Bergabung dengan komunitas pembaca & penulis fiksi berseri.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username Penulis / Pembaca</label>
          <input
            type="text"
            className="form-control"
            placeholder="misal: aisyahnurk"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="nama@email.com"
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
            placeholder="Minimal 6 karakter"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px', marginTop: '8px' }}>
          Daftar Gratis
        </button>
      </form>

      <p style={{ textAlign: 'center', fontSize: '14px', marginTop: '20px', color: '#71717a' }}>
        Sudah punya akun?{' '}
        <Link to="/login" style={{ color: '#ff500a', fontWeight: '700' }}>
          Masuk
        </Link>
      </p>
    </div>
  );
}

export default Register;