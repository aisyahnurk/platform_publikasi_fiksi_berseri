import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import StoryDetail from './pages/StoryDetail';
import ReadChapter from './pages/ReadChapter';
import CreateStory from './pages/CreateStory';
import Login from './pages/Login';
import Register from './pages/Register';
import { dummyStories } from './dataDummy';

function App() {
  const [stories, setStories] = useState(dummyStories);
  const [searchQuery, setSearchQuery] = useState('');

  // Cek apakah user sudah pernah login sebelumnya di browser
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('fiksikita_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('fiksikita_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('fiksikita_user');
  };

  const handleAddStory = (newStory) => {
    setStories([newStory, ...stories]);
  };

  return (
    <Router>
      {/* Navbar hanya tampil jika user sudah login */}
      {user && (
        <Navbar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          user={user}
          onLogout={handleLogout}
        />
      )}

      <Routes>
        {/* Jika belum login, arahkan ke halaman Login */}
        <Route
          path="/login"
          element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/" />}
        />
        <Route
          path="/register"
          element={!user ? <Register onLogin={handleLogin} /> : <Navigate to="/" />}
        />

        {/* Halaman utama & fitur lainnya (terkunci jika belum login) */}
        <Route
          path="/"
          element={user ? <Home stories={stories} searchQuery={searchQuery} /> : <Navigate to="/login" />}
        />
        <Route
          path="/story/:id"
          element={user ? <StoryDetail stories={stories} /> : <Navigate to="/login" />}
        />
        <Route
          path="/story/:id/chapter/:chapterId"
          element={user ? <ReadChapter stories={stories} /> : <Navigate to="/login" />}
        />
        <Route
          path="/create-story"
          element={user ? <CreateStory onAddStory={handleAddStory} user={user} /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
}

export default App;