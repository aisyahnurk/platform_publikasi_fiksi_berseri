import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function ReadChapter({ stories }) {
  const { id, chapterId } = useParams();
  const [fontSize, setFontSize] = useState(18);
  const [darkMode, setDarkMode] = useState(false);

  const story = stories.find((item) => item.id === Number(id));
  const currentIndex = story?.chapters.findIndex((c) => c.id === Number(chapterId));
  const chapter = story?.chapters[currentIndex];

  if (!story || !chapter) return <div className="container"><p>Bab tidak ditemukan.</p></div>;

  const prevChapter = story.chapters[currentIndex - 1];
  const nextChapter = story.chapters[currentIndex + 1];

  return (
    <div style={{
      backgroundColor: darkMode ? '#18181b' : '#ffffff',
      color: darkMode ? '#e4e4e7' : '#18181b',
      minHeight: 'calc(100vh - 68px)',
      transition: '0.2s'
    }}>
      {/* Toolbar Pengaturan Baca */}
      <div style={{
        borderBottom: `1px solid ${darkMode ? '#27272a' : '#e4e4e7'}`,
        padding: '12px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <Link to={`/story/${story.id}`} style={{ color: '#ff500a', fontWeight: '600', fontSize: '14px' }}>
          ← {story.title}
        </Link>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button onClick={() => setFontSize((s) => Math.max(14, s - 2))} className="btn-outline" style={{ padding: '4px 10px' }}>
            A-
          </button>
          <button onClick={() => setFontSize((s) => Math.min(26, s + 2))} className="btn-outline" style={{ padding: '4px 10px' }}>
            A+
          </button>
          <button onClick={() => setDarkMode(!darkMode)} className="btn-outline" style={{ padding: '4px 12px' }}>
            {darkMode ? '☀️ Terang' : '🌙 Gelap'}
          </button>
        </div>
      </div>

      {/* Isi Cerita */}
      <article style={{ maxWidth: '720px', margin: '0 auto', padding: '40px 20px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>{chapter.title}</h1>
        <p style={{ fontSize: '13px', color: '#71717a', marginBottom: '32px' }}>
          Dipublikasikan pada {chapter.date} • oleh @{story.author}
        </p>

        <div style={{
          fontFamily: "'Lora', serif",
          fontSize: `${fontSize}px`,
          lineHeight: '1.9',
          whiteSpace: 'pre-line'
        }}>
          {chapter.content}
        </div>

        {/* Navigasi Antar Bab */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '48px',
          paddingTop: '24px',
          borderTop: `1px solid ${darkMode ? '#27272a' : '#e4e4e7'}`
        }}>
          {prevChapter ? (
            <Link to={`/story/${story.id}/chapter/${prevChapter.id}`}>
              <button className="btn-outline">← Bab Sebelumnya</button>
            </Link>
          ) : <div />}

          {nextChapter ? (
            <Link to={`/story/${story.id}/chapter/${nextChapter.id}`}>
              <button className="btn-primary">Lanjut ke Bab Berikutnya →</button>
            </Link>
          ) : (
            <Link to={`/story/${story.id}`}>
              <button className="btn-primary">Selesai • Kembali ke Detail</button>
            </Link>
          )}
        </div>
      </article>
    </div>
  );
}

export default ReadChapter;