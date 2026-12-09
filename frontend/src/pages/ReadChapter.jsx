import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function ReadChapter({ stories }) {
  const { id, chapterId } = useParams();
  const [fontSize, setFontSize] = useState(18.5);
  const [darkMode, setDarkMode] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [voted, setVoted] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([
    { id: 1, user: 'nadia_writes', text: 'Alurnya rapi banget, bagian ini bikin penasaran sama kelanjutannya!', time: '2 jam lalu' },
  ]);

  const story = stories.find((item) => item.id === Number(id));
  const currentIndex = story?.chapters.findIndex((c) => c.id === Number(chapterId));
  const chapter = story?.chapters[currentIndex];

  // Hitung progress scroll baca
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(Math.min(100, Math.round((window.scrollY / totalHeight) * 100)));
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!story || !chapter) {
    return (
      <div className="container">
        <p style={{ color: '#8a817c' }}>Bab tidak ditemukan.</p>
      </div>
    );
  }

  const prevChapter = story.chapters[currentIndex - 1];
  const nextChapter = story.chapters[currentIndex + 1];

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setComments([
      { id: Date.now(), user: 'aisyah', text: commentText, time: 'Baru saja' },
      ...comments,
    ]);
    setCommentText('');
  };

  // Pisahkan paragraf agar paragraf pertama bisa diberi Drop Cap elegan
  const paragraphs = chapter.content.split('\n\n');

  return (
    <div style={{
      backgroundColor: darkMode ? '#141210' : '#faf9f6',
      color: darkMode ? '#e7e5e4' : '#1c1917',
      minHeight: 'calc(100vh - 74px)',
      paddingBottom: '80px',
      transition: 'background-color 0.3s, color 0.3s'
    }}>
      {/* Reading Progress Bar di bawah Navbar */}
      <div style={{
        position: 'sticky',
        top: '74px',
        zIndex: 90,
        height: '3px',
        width: '100%',
        background: darkMode ? '#292524' : '#e7e5e4'
      }}>
        <div style={{
          height: '100%',
          width: `${scrollProgress}%`,
          background: darkMode ? '#fbbf24' : '#7c2d12',
          transition: 'width 0.15s ease-out'
        }} />
      </div>

      {/* Floating Reader Control Bar */}
      <div style={{
        maxWidth: '780px',
        margin: '0 auto',
        padding: '24px 20px 16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <Link
          to={`/story/${story.id}`}
          style={{
            color: darkMode ? '#d6d3d1' : '#57534e',
            fontWeight: '600',
            fontSize: '13.5px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          ← Kembali ke <span style={{ color: darkMode ? '#fbbf24' : '#7c2d12' }}>{story.title}</span>
        </Link>

        <div style={{
          display: 'flex',
          gap: '6px',
          alignItems: 'center',
          background: darkMode ? '#1c1917' : '#ffffff',
          padding: '5px 8px',
          borderRadius: '99px',
          border: `1px solid ${darkMode ? '#292524' : '#e7e5e4'}`,
          boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
        }}>
          <button
            onClick={() => setFontSize((s) => Math.max(15, s - 1.5))}
            style={{
              background: 'transparent',
              border: 'none',
              padding: '5px 11px',
              borderRadius: '99px',
              fontSize: '12.5px',
              fontWeight: '600',
              color: 'inherit'
            }}
            title="Perkecil huruf"
          >
            A-
          </button>
          <span style={{ fontSize: '11px', color: '#8a817c' }}>|</span>
          <button
            onClick={() => setFontSize((s) => Math.min(26, s + 1.5))}
            style={{
              background: 'transparent',
              border: 'none',
              padding: '5px 11px',
              borderRadius: '99px',
              fontSize: '13.5px',
              fontWeight: '700',
              color: 'inherit'
            }}
            title="Perbesar huruf"
          >
            A+
          </button>
          <span style={{ fontSize: '11px', color: '#8a817c' }}>|</span>
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              background: darkMode ? '#292524' : '#f3f1ed',
              border: 'none',
              padding: '6px 14px',
              borderRadius: '99px',
              fontSize: '12px',
              fontWeight: '600',
              color: darkMode ? '#fbbf24' : '#1c1917'
            }}
          >
            {darkMode ? '☀ Terang' : '☾ Gelap'}
          </button>
        </div>
      </div>

      {/* Lembar Naskah Utama (Editorial Paper Sheet) */}
      <article style={{
        maxWidth: '780px',
        margin: '8px auto 0',
        backgroundColor: darkMode ? '#1c1917' : '#ffffff',
        border: `1px solid ${darkMode ? '#292524' : '#e7e5e4'}`,
        borderRadius: '20px',
        padding: '56px 64px',
        boxShadow: darkMode ? '0 16px 40px rgba(0,0,0,0.4)' : '0 12px 36px rgba(28, 25, 23, 0.05)'
      }}>
        {/* Header Bab Terpusat */}
        <header style={{ textAlign: 'center', marginBottom: '44px' }}>
          <span style={{
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: darkMode ? '#fbbf24' : '#7c2d12',
            fontWeight: '700',
            display: 'block',
            marginBottom: '12px'
          }}>
            {story.genre} • Bagian {String(currentIndex + 1).padStart(2, '0')} dari {String(story.chapters.length).padStart(2, '0')}
          </span>

          <h1 style={{
            fontSize: '34px',
            fontWeight: '700',
            lineHeight: '1.25',
            marginBottom: '14px'
          }}>
            {chapter.title}
          </h1>

          <p style={{ fontSize: '13px', color: '#8a817c' }}>
            Ditulis oleh <strong style={{ color: darkMode ? '#d6d3d1' : '#57534e' }}>@{story.author}</strong> • {chapter.date}
          </p>

          {/* Ornamen Pemisah Klasik */}
          <div style={{
            marginTop: '28px',
            color: darkMode ? '#57534e' : '#d6d3d1',
            letterSpacing: '12px',
            fontSize: '13px'
          }}>
            ✦ ✦ ✦
          </div>
        </header>

        {/* Isi Cerita dengan Tipografi Lora */}
        <div style={{
          fontFamily: "'Lora', serif",
          fontSize: `${fontSize}px`,
          lineHeight: '2',
          color: darkMode ? '#d6d3d1' : '#292524'
        }}>
          {paragraphs.map((para, idx) => (
            <p key={idx} style={{ marginBottom: '24px', textAlign: 'justify' }}>
              {idx === 0 ? (
                <>
                  <span style={{
                    float: 'left',
                    fontFamily: "'Playfair Display', serif",
                    fontSize: `${fontSize * 2.7}px`,
                    lineHeight: '0.85',
                    paddingRight: '10px',
                    paddingTop: '4px',
                    fontWeight: '700',
                    color: darkMode ? '#fbbf24' : '#7c2d12'
                  }}>
                    {para.charAt(0)}
                  </span>
                  {para.slice(1)}
                </>
              ) : (
                para
              )}
            </p>
          ))}
        </div>

        {/* Penutup Bab & Tombol Apresiasi */}
        <div style={{
          marginTop: '48px',
          paddingTop: '28px',
          borderTop: `1px solid ${darkMode ? '#292524' : '#f3f1ed'}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <button
            type="button"
            onClick={() => setVoted(!voted)}
            style={{
              padding: '10px 22px',
              borderRadius: '99px',
              border: `1px solid ${voted ? '#7c2d12' : (darkMode ? '#44403c' : '#d6d3d1')}`,
              background: voted ? (darkMode ? '#431407' : '#fdf2ee') : 'transparent',
              color: voted ? (darkMode ? '#fbbf24' : '#7c2d12') : 'inherit',
              fontWeight: '600',
              fontSize: '13.5px'
            }}
          >
            {voted ? '★ Bab Ini Telah Di-Vote' : '☆ Beri Vote untuk Bab Ini'}
          </button>

          <div style={{ display: 'flex', gap: '10px' }}>
            {prevChapter && (
              <Link to={`/story/${story.id}/chapter/${prevChapter.id}`}>
                <button
                  className="btn-outline"
                  style={{ color: 'inherit', borderColor: darkMode ? '#44403c' : '#d6d3d1' }}
                >
                  ← Sebelumnya
                </button>
              </Link>
            )}

            {nextChapter ? (
              <Link to={`/story/${story.id}/chapter/${nextChapter.id}`}>
                <button className="btn-primary">
                  Bab Berikutnya →
                </button>
              </Link>
            ) : (
              <Link to={`/story/${story.id}`}>
                <button className="btn-primary">
                  Selesai • Detail Buku
                </button>
              </Link>
            )}
          </div>
        </div>
      </article>

      {/* Kolom Catatan & Apresiasi Pembaca */}
      <section style={{
        maxWidth: '780px',
        margin: '24px auto 0',
        backgroundColor: darkMode ? '#1c1917' : '#ffffff',
        border: `1px solid ${darkMode ? '#292524' : '#e7e5e4'}`,
        borderRadius: '20px',
        padding: '32px 40px'
      }}>
        <h3 className="serif-title" style={{ fontSize: '20px', marginBottom: '16px' }}>
          Catatan Pembaca ({comments.length})
        </h3>

        <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
          <input
            type="text"
            placeholder="Tuliskan kesan atau apresiasimu untuk bab ini..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            style={{
              flex: 1,
              padding: '11px 16px',
              borderRadius: '99px',
              border: `1px solid ${darkMode ? '#44403c' : '#d6d3d1'}`,
              background: darkMode ? '#141210' : '#faf9f6',
              color: 'inherit',
              fontSize: '13.5px',
              outline: 'none'
            }}
          />
          <button type="submit" className="btn-primary">
            Kirim
          </button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {comments.map((c) => (
            <div
              key={c.id}
              style={{
                padding: '14px 18px',
                borderRadius: '12px',
                background: darkMode ? '#141210' : '#faf9f6',
                border: `1px solid ${darkMode ? '#292524' : '#f3f1ed'}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12.5px' }}>
                <strong style={{ color: darkMode ? '#fbbf24' : '#7c2d12' }}>@{c.user}</strong>
                <span style={{ color: '#8a817c' }}>{c.time}</span>
              </div>
              <p style={{ fontSize: '14px', color: darkMode ? '#d6d3d1' : '#57534e' }}>{c.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ReadChapter;