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
      {!user ? (
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onLogin={handleLogin} />} />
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
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      )}
    </Router>
  );
}

export default App;