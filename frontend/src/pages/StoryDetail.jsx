import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function StoryDetail({ stories, onLogout }) {
  const { id } = useParams();
  const story = stories.find((item) => item.id === Number(id));
  const [voted, setVoted] = useState(false);

  const backBoxStyle = {
    display: 'inline-block',
    padding: '8px 14px',
    border: '1px solid #d6d3d1',
    borderRadius: '8px',
    background: '#ffffff',
    fontSize: '13.5px',
    color: '#1c1917',
    fontWeight: '500',
    textDecoration: 'none',
  };

  const logoutBtnStyle = {
    padding: '8px 16px',
    border: '1px solid #e0bcbc',
    borderRadius: '8px',
    background: '#f9ecec',
    color: '#6d2e2e',
    fontSize: '13.5px',
    fontWeight: '600',
    cursor: 'pointer',
  };

  if (!story) {
    return (
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <Link to="/" style={backBoxStyle}>
            ← Kembali ke Katalog Cerita
          </Link>
          <button type="button" onClick={onLogout} style={logoutBtnStyle}>
            Keluar
          </button>
        </div>
        <p style={{ color: '#8a817c' }}>Cerita tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Navigasi Kembali (Kotak) & Tombol Keluar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', gap: '12px', flexWrap: 'wrap' }}>
        <Link to="/" style={backBoxStyle}>
          ← Kembali ke Katalog Cerita
        </Link>
        <button type="button" onClick={onLogout} style={logoutBtnStyle}>
          Keluar
        </button>
      </div>

      {/* Kartu Utama Detail Buku */}
      <div style={{
        background: '#ffffff',
        borderRadius: '20px',
        padding: '36px',
        border: '1px solid #e7e5e4',
        boxShadow: '0 12px 32px rgba(28, 25, 23, 0.05)',
        display: 'flex',
        gap: '36px',
        flexWrap: 'wrap',
        alignItems: 'center'
      }}>
        {/* Sampul Buku Besar */}
        <div
          className="book-cover"
          style={{
            width: '185px',
            height: '270px',
            background: story.coverColor,
            padding: '22px 18px',
            flexShrink: 0
          }}
        >
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', opacity: 0.85 }}>
            {story.genre}
          </span>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '21px', fontWeight: '700', lineHeight: '1.25' }}>
            {story.title}
          </span>
        </div>

        {/* Informasi & Aksi */}
        <div style={{ flex: 1, minWidth: '280px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span className="tag-badge">{story.genre}</span>
            <span style={{
              fontSize: '12px',
              fontWeight: '600',
              color: story.status === 'Tamat' ? '#15803d' : '#b45309'
            }}>
              ● {story.status}
            </span>
          </div>

          <h1 style={{ fontSize: '34px', fontWeight: '700', color: '#1c1917', marginBottom: '6px', lineHeight: '1.2' }}>
            {story.title}
          </h1>
          <p style={{ fontSize: '14.5px', color: '#8a817c', marginBottom: '20px' }}>
            Ditulis oleh <strong style={{ color: '#1c1917' }}>@{story.author}</strong>
          </p>

          {/* Statistik */}
          <div style={{
            display: 'inline-flex',
            gap: '24px',
            padding: '12px 20px',
            background: '#faf9f6',
            borderRadius: '12px',
            border: '1px solid #f3f1ed',
            marginBottom: '22px',
            fontSize: '13.5px',
            color: '#57534e'
          }}>
            <span><strong style={{ color: '#1c1917' }}>{story.reads}</strong> Dibaca</span>
            <span>•</span>
            <span><strong style={{ color: '#1c1917' }}>{story.votes}</strong> Vote</span>
            <span>•</span>
            <span><strong style={{ color: '#1c1917' }}>{story.chapters.length}</strong> Bagian</span>
          </div>

          {/* Sinopsis */}
          <p style={{
            fontSize: '15px',
            color: '#57534e',
            lineHeight: '1.75',
            marginBottom: '28px',
            maxWidth: '650px'
          }}>
            {story.synopsis}
          </p>

          {/* Tombol Baca & Vote */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {story.chapters.length > 0 && (
              <Link to={`/story/${story.id}/chapter/${story.chapters[0].id}`}>
                <button className="btn-primary" style={{ padding: '12px 28px', fontSize: '14px' }}>
                  Mulai Membaca Bab 1 →
                </button>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setVoted(!voted)}
              className="btn-outline"
              style={{
                borderColor: voted ? '#7c2d12' : '#d6d3d1',
                background: voted ? '#fdf2ee' : 'transparent',
                color: voted ? '#7c2d12' : '#1c1917',
                fontWeight: '600'
              }}
            >
              {voted ? '★ Telah Diapresiasi' : '☆ Apresiasi Karya (Vote)'}
            </button>
          </div>
        </div>
      </div>

      {/* Daftar Isi / Bab */}
      <div style={{
        background: '#ffffff',
        borderRadius: '20px',
        padding: '32px 36px',
        border: '1px solid #e7e5e4',
        boxShadow: '0 2px 8px rgba(28, 25, 23, 0.04)',
        marginTop: '28px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          paddingBottom: '14px',
          borderBottom: '1px solid #f3f1ed'
        }}>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#1c1917' }}>
            Daftar Bagian Cerita
          </h2>
          <span style={{ fontSize: '13px', color: '#8a817c' }}>
            {story.chapters.length} bab tersedia
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {story.chapters.map((chap, index) => (
            <Link
              key={chap.id}
              to={`/story/${story.id}/chapter/${chap.id}`}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 18px',
                borderRadius: '12px',
                background: '#faf9f6',
                border: '1px solid #f3f1ed',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#d6d3d1';
                e.currentTarget.style.background = '#f3f1ed';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#f3f1ed';
                e.currentTarget.style.background = '#faf9f6';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <span style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '14px',
                  fontWeight: '700',
                  color: '#7c2d12',
                  width: '28px'
                }}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span style={{ fontWeight: '600', fontSize: '15px', color: '#1c1917' }}>
                  {chap.title}
                </span>
              </div>

              <span style={{ fontSize: '12.5px', color: '#8a817c' }}>
                {chap.date} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StoryDetail;