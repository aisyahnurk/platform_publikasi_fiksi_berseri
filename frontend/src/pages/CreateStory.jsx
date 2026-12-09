import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const COVER_THEMES = [
  { name: 'Terracotta Senja', value: 'linear-gradient(155deg, #7c2d12, #b45309)' },
  { name: 'Midnight Slate', value: 'linear-gradient(155deg, #1e293b, #334155)' },
  { name: 'Forest Emerald', value: 'linear-gradient(155deg, #14532d, #166534)' },
  { name: 'Royal Plum', value: 'linear-gradient(155deg, #31102f, #4c1d95)' },
  { name: 'Espresso Klasik', value: 'linear-gradient(155deg, #1c1917, #44403c)' },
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
      {/* Header Navigasi Atas */}
      <div style={{ marginBottom: '28px' }}>
        <Link to="/" style={{ fontSize: '13.5px', color: '#8a817c', fontWeight: '500' }}>
          ← Kembali ke Katalog Cerita
        </Link>
        <div style={{ marginTop: '12px' }}>
          <span className="tag-badge" style={{ marginBottom: '10px' }}>Studio Penulis</span>
          <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#1c1917' }}>
            Publikasikan Karya Baru
          </h1>
          <p style={{ fontSize: '14.5px', color: '#57534e', marginTop: '4px' }}>
            Lengkapi detail naskah dan bab pembuka untuk mulai membagikan ceritamu kepada pembaca.
          </p>
        </div>
      </div>

      {/* Layout 2 Kolom: Preview Sampul Kiri + Form Naskah Kanan */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '32px',
        alignItems: 'start'
      }}>
        {/* Kolom Kiri: Live Preview Kartu Buku */}
        <div style={{
          background: '#ffffff',
          padding: '28px',
          borderRadius: '20px',
          border: '1px solid #e7e5e4',
          boxShadow: '0 2px 8px rgba(28, 25, 23, 0.04)',
          maxWidth: '340px'
        }}>
          <div style={{
            fontSize: '11px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#8a817c',
            marginBottom: '18px'
          }}>
            Pratinjau Sampul Buku
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div
              className="book-cover"
              style={{
                width: '165px',
                height: '240px',
                background: coverColor,
                padding: '20px 16px',
                marginBottom: '18px',
                textAlign: 'left'
              }}
            >
              <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.85 }}>
                {genre}
              </span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '18px', fontWeight: '700', lineHeight: '1.25' }}>
                {title || 'Judul Ceritamu'}
              </span>
            </div>

            <h3 className="serif-title" style={{ fontSize: '19px', fontWeight: '700', marginBottom: '4px' }}>
              {title || 'Judul Ceritamu'}
            </h3>
            <p style={{ fontSize: '13px', color: '#8a817c', marginBottom: '14px' }}>
              oleh @{user ? user.username : 'penulis'}
            </p>

            {/* Pilihan Warna Sampul */}
            <div style={{ width: '100%', paddingTop: '16px', borderTop: '1px solid #f3f1ed' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#57534e', marginBottom: '10px' }}>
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
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: theme.value,
                      border: coverColor === theme.value ? '3px solid #1c1917' : '2px solid #ffffff',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
                      transition: 'transform 0.15s'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Formulir Detail Cerita & Bab 1 */}
        <div style={{
          background: '#ffffff',
          padding: '36px',
          borderRadius: '20px',
          border: '1px solid #e7e5e4',
          boxShadow: '0 12px 32px rgba(28, 25, 23, 0.05)',
          gridColumn: 'span 2'
        }}>
          <form onSubmit={handleSubmit}>
            <h3 className="serif-title" style={{ fontSize: '20px', marginBottom: '18px', color: '#1c1917' }}>
              1. Identitas Naskah
            </h3>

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

            <hr style={{ margin: '28px 0', border: 'none', borderTop: '1px solid #e7e5e4' }} />

            <h3 className="serif-title" style={{ fontSize: '20px', marginBottom: '18px', color: '#1c1917' }}>
              2. Naskah Bab Pertama
            </h3>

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
                rows="9"
                className="form-control"
                style={{ fontFamily: "'Lora', serif", fontSize: '15.5px', lineHeight: '1.8' }}
                placeholder="Mulai rangkai paragraf pertamamu di sini..."
                required
                value={firstChapterContent}
                onChange={(e) => setFirstChapterContent(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
              <Link to="/">
                <button type="button" className="btn-outline">
                  Batal
                </button>
              </Link>
              <button type="submit" className="btn-primary" style={{ padding: '12px 28px', fontSize: '14px' }}>
                Terbitkan ke Katalog →
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateStory;