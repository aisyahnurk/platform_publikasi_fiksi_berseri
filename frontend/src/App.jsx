import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import StoryDetail from './pages/StoryDetail';
import ReadChapter from './pages/ReadChapter';
import CreateStory from './pages/CreateStory';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import { dummyStories } from './dataDummy';

const INITIAL_USERS = [
  { id: 1, username: 'aisyah', email: 'aisyah@fiksikita.id', role: 'User', status: 'Aktif', storiesCount: 2, joined: 'Nov 2026' },
  { id: 2, username: 'bintang_senja', email: 'bintang@fiksikita.id', role: 'User', status: 'Aktif', storiesCount: 1, joined: 'Nov 2026' },
  { id: 3, username: 'nadia_writes', email: 'nadia@fiksikita.id', role: 'User', status: 'Aktif', storiesCount: 1, joined: 'Des 2026' },
  { id: 4, username: 'raka_dev', email: 'raka@fiksikita.id', role: 'User', status: 'Ditangguhkan', storiesCount: 0, joined: 'Okt 2026' },
];

function App() {
  const [stories, setStories] = useState(dummyStories);
  const [genres, setGenres] = useState(['AU', 'Romance', 'Sci-Fi', 'Misteri', 'Fantasi']);
  const [searchQuery, setSearchQuery] = useState('');

  // State daftar semua user (tersimpan di localStorage)
  const [users, setUsers] = useState(() => {
    try {
      const savedUsers = localStorage.getItem('fiksikita_users');
      return savedUsers ? JSON.parse(savedUsers) : INITIAL_USERS;
    } catch {
      return INITIAL_USERS;
    }
  });

  useEffect(() => {
    localStorage.setItem('fiksikita_users', JSON.stringify(users));
  }, [users]);

  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('fiksikita_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('fiksikita_user', JSON.stringify(userData));
  };

  // Fungsi khusus saat ada user baru mendaftar
  const handleRegister = (newUserData) => {
    const alreadyExists = users.some(
      (u) => u.username.toLowerCase() === newUserData.username.toLowerCase()
    );

    if (!alreadyExists) {
      const userRecord = {
        id: Date.now(),
        username: newUserData.username,
        email: newUserData.email || `${newUserData.username}@fiksikita.id`,
        role: 'User',
        status: 'Aktif',
        storiesCount: 0,
        joined: 'Baru saja',
      };
      setUsers((prev) => [userRecord, ...prev]);
    }

    handleLogin(newUserData);
  };

  const handleToggleUserStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === 'Aktif' ? 'Ditangguhkan' : 'Aktif' }
          : u
      )
    );
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('fiksikita_user');
  };

  const handleAddStory = (newStory) => {
    setStories([newStory, ...stories]);
  };

  const handleDeleteStory = (storyId) => {
    setStories(stories.filter((s) => s.id !== storyId));
  };

  const handleAddGenre = (genreName) => {
    setGenres([...genres, genreName]);
  };

  const handleDeleteGenre = (genreName) => {
    setGenres(genres.filter((g) => g !== genreName));
  };

  return (
    <Router>
      {!user ? (
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onLogin={handleRegister} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      ) : (
        <div className="workspace-layout">
          <Navbar user={user} onLogout={handleLogout} />
          <main className="workspace-main">
            <Routes>
              <Route
                path="/"
                element={
                  <Home
                    stories={stories}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                  />
                }
              />
              <Route path="/story/:id" element={<StoryDetail stories={stories} />} />
              <Route path="/story/:id/chapter/:chapterId" element={<ReadChapter stories={stories} />} />
              <Route path="/create-story" element={<CreateStory onAddStory={handleAddStory} user={user} />} />
              <Route
                path="/admin"
                element={
                  user.role === 'admin' ? (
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
                  ) : (
                    <Navigate to="/" />
                  )
                }
              />
              <Route path="*" element={<Navigate to={user.role === 'admin' ? '/admin' : '/'} />} />
            </Routes>
          </main>
        </div>
      )}
    </Router>
  );
}

export default App;