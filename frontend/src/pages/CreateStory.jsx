import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const COVER_THEMES = [
  { name: 'Teal Perpustakaan', value: 'linear-gradient(155deg, #2b4640, #3a5c54)' },
  { name: 'Burgundy Klasik', value: 'linear-gradient(155deg, #6d2e2e, #4a1c1c)' },
  { name: 'Espresso Hangat', value: 'linear-gradient(155deg, #3b322c, #574a41)' },
  { name: 'Midnight Slate', value: 'linear-gradient(155deg, #1e293b, #334155)' },
  { name: 'Olive Senja', value: 'linear-gradient(155deg, #3f4e3c, #5c6e58)' },
];

function CreateStory({ onAddStory, user }) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('AU');
  const [synopsis, setSynopsis] = useState('');
  const [coverColor, setCoverColor] = useState(COVER_THEMES[0].value);
  const [firstChapterTitle, setFirstChapterTitle] = useState('Bab 1: Permulaan');
  const [firstChapterContent, setFirstChapterContent] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newStory = {
      id: Date.now(),
      title,
      author: user ? user.username : 'penulis_baru',
      genre,
      status: 'Berlanjut',
      reads: '1',
      votes: '1',
      coverColor,
      synopsis,
      chapters: [
        {
          id: Date.now() + 1,
          number: 1,
          title: firstChapterTitle,
          date: 'Baru saja',
          content: firstChapterContent,
        },
      ],
    };
    onAddStory(newStory);
    navigate('/');
  };

  return (
    <div className="container">
      {/* Topbar Navigasi Tombol */}
      <div className="topbar">
        <Link to="/">
          <button type="button" className="btn-outline">
            ← Kembali ke Dashboard
          </button>
        </Link>
        <span className="tag-badge">Studio Penulis • Naskah Baru</span>
      </div>

      {/* Header Banner */}
      <div className="bento-banner" style={{ padding: '24px 32px', marginBottom: '24px' }}>
        <div>
          <span className="bento-banner-eyebrow">Studio Kreatif</span>
          <h1 style={{ fontSize: '30px' }}>Publikasikan Karya Baru</h1>
          <p style={{ fontSize: '13.5px', color: '#d6e4e0' }}>
            Lengkapi identitas naskah dan bab pembuka untuk diterbitkan ke rak perpustakaan.
          </p>
        </div>
        <div style={{ fontSize: '42px', opacity: 0.9 }}>✍️</div>
      </div>

      {/* Layout 2 Kolom */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '290px 1fr',
        gap: '24px',
        alignItems: 'start'
      }}>
        {/* Kolom Kiri: Pratinjau Sampul */}
        <div className="bento-box" style={{ textAlign: 'center' }}>
          <div className="bento-title" style={{ justifyContent: 'center' }}>
            <span>Pratinjau Sampul Buku</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div
              className="book-cover"
              style={{
                width: '165px',
                height: '235px',
                background: coverColor,
                padding: '20px 16px',
                marginBottom: '16px',
                textAlign: 'left'
              }}
            >
              <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.85 }}>
                {genre}
              </span>
              <span className="book-cover-title" style={{ fontSize: '18px' }}>
                {title || 'Judul Ceritamu'}
              </span>
            </div>

            <h3 className="editorial-serif" style={{ fontSize: '20px', fontWeight: '700', marginBottom: '2px' }}>
              {title || 'Judul Ceritamu'}
            </h3>
            <p style={{ fontSize: '12.5px', color: '#968e85', marginBottom: '16px' }}>
              oleh @{user ? user.username : 'penulis'}
            </p>

            {/* Pilihan Warna Sampul */}
            <div style={{ width: '100%', paddingTop: '14px', borderTop: '1px solid #e5dfd5' }}>
              <label style={{ display: 'block', fontSize: '11.5px', fontWeight: '600', color: '#6b635b', marginBottom: '10px' }}>
                Pilih Nuansa Sampul
              </label>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                {COVER_THEMES.map((theme) => (
                  <button
                    key={theme.name}
                    type="button"
                    title={theme.name}
                    onClick={() => setCoverColor(theme.value)}
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      background: theme.value,
                      border: coverColor === theme.value ? '3px solid #2d2926' : '2px solid #ffffff',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.18)'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Form Naskah */}
        <div className="bento-box" style={{ background: '#ffffff', padding: '32px' }}>
          <form onSubmit={handleSubmit}>
            <div className="bento-title">
              <span>1. Identitas Naskah</span>
            </div>

            <div className="form-group">
              <label>Judul Cerita</label>
              <input
                type="text"
                className="form-control"
                placeholder="Tuliskan judul karya yang memikat..."
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Kategori / Genre</label>
              <select
                className="form-control"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
              >
                <option value="AU">AU (Alternate Universe)</option>
                <option value="Romance">Romance</option>
                <option value="Sci-Fi">Sci-Fi</option>
                <option value="Misteri">Misteri</option>
                <option value="Fantasi">Fantasi</option>
              </select>
            </div>

            <div className="form-group">
              <label>Sinopsis / Blurb</label>
              <textarea
                rows="3"
                className="form-control"
                placeholder="Tuliskan ringkasan premis cerita untuk menarik minat pembaca..."
                required
                value={synopsis}
                onChange={(e) => setSynopsis(e.target.value)}
              />
            </div>

            <hr style={{ margin: '24px 0', border: 'none', borderTop: '1px solid #e5dfd5' }} />

            <div className="bento-title">
              <span>2. Naskah Bab Pertama</span>
            </div>

            <div className="form-group">
              <label>Judul Bab 1</label>
              <input
                type="text"
                className="form-control"
                required
                value={firstChapterTitle}
                onChange={(e) => setFirstChapterTitle(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Isi Cerita</label>
              <textarea
                rows="8"
                className="form-control"
                style={{ fontFamily: "'Lora', serif", fontSize: '15px', lineHeight: '1.8' }}
                placeholder="Mulai rangkai paragraf pertamamu di sini..."
                required
                value={firstChapterContent}
                onChange={(e) => setFirstChapterContent(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
              <Link to="/">
                <button type="button" className="btn-outline">
                  Batal
                </button>
              </Link>
              <button type="submit" className="btn-primary">
                Terbitkan ke Rak →
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateStory;