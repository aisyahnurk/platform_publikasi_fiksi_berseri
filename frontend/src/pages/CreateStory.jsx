import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreateStory() {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('Romance');
  const [synopsis, setSynopsis] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Cerita "${title}" siap dikirim ke backend!`);
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Publikasikan Cerita Baru</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        <div>
          <label>Judul Cerita</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          />
        </div>
        <div>
          <label>Genre</label>
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          >
            <option value="Romance">Romance</option>
            <option value="AU (Alternate Universe)">AU (Alternate Universe)</option>
            <option value="Fantasi">Fantasi</option>
            <option value="Misteri">Misteri</option>
          </select>
        </div>
        <div>
          <label>Sinopsis</label>
          <textarea
            rows="4"
            required
            value={synopsis}
            onChange={(e) => setSynopsis(e.target.value)}
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          />
        </div>
        <button type="submit" style={{ padding: '12px', backgroundColor: '#0284c7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
          Simpan Cerita
        </button>
      </form>
    </div>
  );
}

export default CreateStory;