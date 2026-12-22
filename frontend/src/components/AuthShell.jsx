import { Link } from 'react-router-dom';

// Kerangka halaman masuk & daftar: panel ungu di kiri, formulir di kanan.
function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="auth">
      <aside className="auth-side">
        <Link to="/login" className="brand brand-light">
          <img src="/favicon.svg" alt="" width="34" height="34" />
          <span>fiksikita</span>
        </Link>

        <div className="auth-quote">
          <div className="chat-bubble auth-b1">kamu udah baca bab 12 belum??</div>
          <div className="chat-bubble auth-b2">belum, jangan spoiler. aku baru mau mulai</div>
          <div className="chat-bubble auth-b1">oke. tapi siap-siap nggak tidur ya</div>
        </div>

        <p className="auth-tag">Novel dan AU chat berseri, dari penulis Indonesia.</p>
      </aside>

      <main className="auth-main">
        <div className="auth-card">
          <h1>{title}</h1>
          <p className="muted">{subtitle}</p>
          {children}
          <p className="auth-foot">{footer}</p>
        </div>
      </main>
    </div>
  );
}

export default AuthShell;
