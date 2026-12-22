import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import api, { getStories } from './api';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import StoryDetail from './pages/StoryDetail';
import ReadChapter from './pages/ReadChapter';
import CreateStory from './pages/CreateStory';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Register from './pages/Register';

// Data contoh untuk halaman admin (backend belum punya endpoint kelola user)
const INITIAL_USERS = [
  { id: 1, username: 'aisyah', email: 'aisyah@fiksikita.id', role: 'User', status: 'Aktif', storiesCount: 2, joined: 'Nov 2026' },
  { id: 2, username: 'bintang_senja', email: 'bintang@fiksikita.id', role: 'User', status: 'Aktif', storiesCount: 1, joined: 'Nov 2026' },
  { id: 3, username: 'nadia_writes', email: 'nadia@fiksikita.id', role: 'User', status: 'Aktif', storiesCount: 1, joined: 'Des 2026' },
  { id: 4, username: 'raka_dev', email: 'raka@fiksikita.id', role: 'User', status: 'Ditangguhkan', storiesCount: 0, joined: 'Okt 2026' },
];

const INITIAL_GENRES = ['AU', 'Romance', 'Sci-Fi', 'Misteri', 'Fantasi'];

// Membaca localStorage tanpa membuat aplikasi error jika datanya rusak
function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [genres, setGenres] = useState(INITIAL_GENRES);
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState(() => readStorage('fiksikita_users', INITIAL_USERS));
  const [user, setUser] = useState(() =>
    localStorage.getItem('fiksikita_token') ? readStorage('fiksikita_user', null) : null
  );

  useEffect(() => {
    localStorage.setItem('fiksikita_users', JSON.stringify(users));
  }, [users]);

  // Ambil cerita dari backend setelah login
  useEffect(() => {
    if (!user) return;
    getStories()
      .then(setStories)
      .catch(() => alert('Gagal mengambil data. Cek apakah backend menyala.'))
      .finally(() => setLoading(false));
  }, [user]);

  // ---------- Akun ----------
  const handleLogin = (userData) => {
    localStorage.setItem('fiksikita_user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleRegister = (newUser) => {
    const exists = users.some(
      (u) => u.username.toLowerCase() === newUser.username.toLowerCase()
    );

    if (!exists) {
      const record = {
        id: Date.now(),
        username: newUser.username,
        email: newUser.email,
        role: 'User',
        status: 'Aktif',
        storiesCount: 0,
        joined: 'Baru saja',
      };
      setUsers((prev) => [record, ...prev]);
    }

    handleLogin(newUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('fiksikita_token');
    localStorage.removeItem('fiksikita_user');
    setUser(null);
  };

  // ---------- Cerita ----------
  const handleAddStory = async (story) => {
    try {
      const { data } = await api.post('/stories', {
        title: story.title,
        synopsis: story.synopsis,
        genre: story.genre,
        cover_url: story.coverColor, // sementara: warna sampul disimpan di sini
      });
      await api.post(`/stories/${data.id}/chapters`, {
        chapter_number: 1,
        title: story.chapters[0].title,
        format_type: 'narrative',
        narrative_content: story.chapters[0].content,
      });
      setStories(await getStories());
    } catch {
      alert('Gagal menerbitkan cerita.');
    }
  };

  const handleDeleteStory = async (storyId) => {
    try {
      await api.delete(`/stories/${storyId}`);
      setStories((prev) => prev.filter((s) => s.id !== storyId));
    } catch (err) {
      alert(err.response?.data?.detail || 'Gagal menghapus cerita.');
    }
  };

  // ---------- Admin (masih lokal) ----------
  const handleToggleUserStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === 'Aktif' ? 'Ditangguhkan' : 'Aktif' } : u
      )
    );
  };

  const handleAddGenre = (name) => setGenres((prev) => [...prev, name]);
  const handleDeleteGenre = (name) => setGenres((prev) => prev.filter((g) => g !== name));

  // ---------- Tampilan ----------
  if (!user) {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onLogin={handleRegister} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    );
  }

  if (loading) return <p>Memuat...</p>;

  const isAdmin = user.role === 'admin';

  return (
    <Router>
      <div className="workspace-layout">
        <Navbar user={user} onLogout={handleLogout} />
        <main className="workspace-main">
          <Routes>
            <Route
              path="/"
              element={
                <Home stories={stories} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
              }
            />
            <Route path="/story/:id" element={<StoryDetail stories={stories} />} />
            <Route path="/story/:id/chapter/:chapterId" element={<ReadChapter stories={stories} />} />
            <Route path="/create-story" element={<CreateStory onAddStory={handleAddStory} user={user} />} />
            {isAdmin && (
              <Route
                path="/admin"
                element={
                  <AdminDashboard
                    stories={stories}
                    onDeleteStory={handleDeleteStory}
                    genres={genres}
                    onAddGenre={handleAddGenre}
                    onDeleteGenre={handleDeleteGenre}
                    users={users}
                    onToggleUserStatus={handleToggleUserStatus}
                    onLogout={handleLogout}
                  />
                }
              />
            )}
            <Route path="*" element={<Navigate to={isAdmin ? '/admin' : '/'} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;