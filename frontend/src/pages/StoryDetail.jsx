import { useParams, Link } from 'react-router-dom';
import { dummyStories } from '../dataDummy';

function StoryDetail() {
  const { id } = useParams();
  const story = dummyStories.find((item) => item.id === Number(id));

  if (!story) return <p>Cerita tidak ditemukan.</p>;

  return (
    <div>
      <Link to="/" style={{ textDecoration: 'none', color: '#64748b' }}>← Kembali ke Beranda</Link>
      <div style={{ marginTop: '20px', padding: '20px', border: '1px solid #cbd5e1', borderRadius: '10px' }}>
        <span style={{ fontSize: '12px', backgroundColor: '#e0f2fe', color: '#0369a1', padding: '4px 10px', borderRadius: '12px' }}>
          {story.genre}
        </span>
        <h1>{story.title}</h1>
        <p style={{ color: '#64748b' }}>Oleh: <strong>{story.author}</strong></p>
        <p style={{ lineHeight: '1.6' }}>{story.synopsis}</p>
      </div>

      <h3 style={{ marginTop: '30px' }}>Daftar Bab ({story.chapters.length})</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {story.chapters.map((chap) => (
          <Link
            key={chap.id}
            to={`/story/${story.id}/chapter/${chap.id}`}
            style={{
              padding: '14px',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              textDecoration: 'none',
              color: '#0f172a',
              backgroundColor: '#f8fafc'
            }}
          >
            {chap.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default StoryDetail;