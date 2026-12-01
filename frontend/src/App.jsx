import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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
  const [user, setUser] = useState(null);

  const handleAddStory = (newStory) => {
    setStories([newStory, ...stories]);
  };

  return (
    <Router>
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        user={user}
        onLogout={() => setUser(null)}
      />
      <Routes>
        <Route path="/" element={<Home stories={stories} searchQuery={searchQuery} />} />
        <Route path="/story/:id" element={<StoryDetail stories={stories} />} />
        <Route path="/story/:id/chapter/:chapterId" element={<ReadChapter stories={stories} />} />
        <Route path="/create-story" element={<CreateStory onAddStory={handleAddStory} user={user} />} />
        <Route path="/login" element={<Login onLogin={setUser} />} />
        <Route path="/register" element={<Register onLogin={setUser} />} />
      </Routes>
    </Router>
  );
}

export default App;