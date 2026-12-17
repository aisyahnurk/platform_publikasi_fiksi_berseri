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
        <p style={{ color: '#968e85' }}>Bab tidak ditemukan.</p>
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

  const paragraphs = chapter.content.split('\n\n');

  return (
    <div style={{
      backgroundColor: darkMode ? '#181614' : '#fcfbf9',
      color: darkMode ? '#e5dfd5' : '#2d2926',
      minHeight: '100vh',
      paddingBottom: '80px',
      borderRadius: '16px',
      transition: 'background-color 0.3s, color 0.3s'
    }}>
      {/* Reading Progress Bar menempel rapi di tepi paling atas layar */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        height: '4px',
        background: darkMode ? '#292524' : '#e5dfd5'
      }}>
        <div style={{
          height: '100%',
          width: `${scrollProgress}%`,
          background: darkMode ? '#c68b38' : '#2b4640',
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
            color: darkMode ? '#d6d3d1' : '#6b635b',
            fontWeight: '600',
            fontSize: '13.5px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          ← Kembali ke <span style={{ color: darkMode ? '#e5b54f' : '#2b4640' }}>{story.title}</span>
        </Link>

        <div style={{
          display: 'flex',
          gap: '6px',
          alignItems: 'center',
          background: darkMode ? '#24201d' : '#f6f3ec',
          padding: '5px 8px',
          borderRadius: '10px',
          border: `1px solid ${darkMode ? '#36302b' : '#e5dfd5'}`
        }}>
          <button
            onClick={() => setFontSize((s) => Math.max(15, s - 1.5))}
            style={{
              background: 'transparent',
              border: 'none',
              padding: '5px 11px',
              borderRadius: '7px',
              fontSize: '12.5px',
              fontWeight: '600',
              color: 'inherit'
            }}
            title="Perkecil huruf"
          >
            A-
          </button>
          <span style={{ fontSize: '11px', color: '#968e85' }}>|</span>
          <button
            onClick={() => setFontSize((s) => Math.min(26, s + 1.5))}
            style={{
              background: 'transparent',
              border: 'none',
              padding: '5px 11px',
              borderRadius: '7px',
              fontSize: '13.5px',
              fontWeight: '700',
              color: 'inherit'
            }}
            title="Perbesar huruf"
          >
            A+
          </button>
          <span style={{ fontSize: '11px', color: '#968e85' }}>|</span>
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              background: darkMode ? '#36302b' : '#ffffff',
              border: `1px solid ${darkMode ? '#443d37' : '#e5dfd5'}`,
              padding: '6px 14px',
              borderRadius: '7px',
              fontSize: '12px',
              fontWeight: '600',
              color: darkMode ? '#e5b54f' : '#2d2926'
            }}
          >
            {darkMode ? '☀ Terang' : '☾ Gelap'}
          </button>
        </div>
      </div>

      {/* Lembar Naskah Utama */}
      <article style={{
        maxWidth: '780px',
        margin: '8px auto 0',
        backgroundColor: darkMode ? '#201d1a' : '#ffffff',
        border: `1px solid ${darkMode ? '#36302b' : '#e5dfd5'}`,
        borderRadius: '16px',
        padding: '52px 60px',
        boxShadow: darkMode ? '0 16px 40px rgba(0,0,0,0.4)' : '0 4px 16px rgba(45, 41, 38, 0.04)'
      }}>
        {/* Header Bab Terpusat */}
        <header style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: darkMode ? '#e5b54f' : '#2b4640',
            fontWeight: '700',
            display: 'block',
            marginBottom: '12px'
          }}>
            {story.genre} • Bagian {String(currentIndex + 1).padStart(2, '0')} dari {String(story.chapters.length).padStart(2, '0')}
          </span>

          <h1 style={{
            fontSize: '36px',
            fontWeight: '700',
            lineHeight: '1.2',
            marginBottom: '12px'
          }}>
            {chapter.title}
          </h1>

          <p style={{ fontSize: '13px', color: '#968e85' }}>
            Ditulis oleh <strong style={{ color: darkMode ? '#e5dfd5' : '#6b635b' }}>@{story.author}</strong> • {chapter.date}
          </p>

          {/* Ornamen Pemisah */}
          <div style={{
            marginTop: '24px',
            color: darkMode ? '#4a423b' : '#d5cec2',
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
          color: darkMode ? '#e5dfd5' : '#2d2926'
        }}>
          {paragraphs.map((para, idx) => (
            <p key={idx} style={{ marginBottom: '24px', textAlign: 'justify' }}>
              {idx === 0 ? (
                <>
                  <span style={{
                    float: 'left',
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: `${fontSize * 2.8}px`,
                    lineHeight: '0.85',
                    paddingRight: '10px',
                    paddingTop: '4px',
                    fontWeight: '700',
                    color: darkMode ? '#e5b54f' : '#2b4640'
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
          borderTop: `1px solid ${darkMode ? '#36302b' : '#f2eee6'}`,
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
              padding: '9px 20px',
              borderRadius: '8px',
              border: `1px solid ${voted ? '#6d2e2e' : (darkMode ? '#443d37' : '#e5dfd5')}`,
              background: voted ? (darkMode ? '#451a1a' : '#f9ecec') : 'transparent',
              color: voted ? (darkMode ? '#fca5a5' : '#6d2e2e') : 'inherit',
              fontWeight: '600',
              fontSize: '13px'
            }}
          >
            {voted ? '★ Bab Ini Telah Di-Vote' : '☆ Beri Vote untuk Bab Ini'}
          </button>

          <div style={{ display: 'flex', gap: '10px' }}>
            {prevChapter && (
              <Link to={`/story/${story.id}/chapter/${prevChapter.id}`}>
                <button
                  className="btn-outline"
                  style={{ color: 'inherit', borderColor: darkMode ? '#443d37' : '#e5dfd5' }}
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
        backgroundColor: darkMode ? '#201d1a' : '#f6f3ec',
        border: `1px solid ${darkMode ? '#36302b' : '#e5dfd5'}`,
        borderRadius: '16px',
        padding: '28px 36px'
      }}>
        <h3 className="editorial-serif" style={{ fontSize: '22px', marginBottom: '16px' }}>
          Catatan Pembaca ({comments.length})
        </h3>

        <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="Tuliskan kesan atau apresiasimu untuk bab ini..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: '8px',
              border: `1px solid ${darkMode ? '#443d37' : '#e5dfd5'}`,
              background: darkMode ? '#181614' : '#ffffff',
              color: 'inherit',
              fontSize: '13.5px',
              outline: 'none'
            }}
          />
          <button type="submit" className="btn-primary">
            Kirim
          </button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {comments.map((c) => (
            <div
              key={c.id}
              style={{
                padding: '14px 16px',
                borderRadius: '10px',
                background: darkMode ? '#181614' : '#ffffff',
                border: `1px solid ${darkMode ? '#36302b' : '#e5dfd5'}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12.5px' }}>
                <strong style={{ color: darkMode ? '#e5b54f' : '#2b4640' }}>@{c.user}</strong>
                <span style={{ color: '#968e85' }}>{c.time}</span>
              </div>
              <p style={{ fontSize: '13.5px', color: darkMode ? '#e5dfd5' : '#6b635b' }}>{c.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ReadChapter;