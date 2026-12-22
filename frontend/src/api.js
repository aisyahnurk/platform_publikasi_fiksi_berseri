import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:8000' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('fiksikita_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(undefined, (error) => {
  if (error.response?.status === 401 && localStorage.getItem('fiksikita_token')) {
    localStorage.removeItem('fiksikita_token');
    localStorage.removeItem('fiksikita_user');
    window.location.href = '/login';
  }
  return Promise.reject(error);
});

export async function login(username, password) {
  const { data } = await api.post('/auth/login', new URLSearchParams({ username, password }));
  localStorage.setItem('fiksikita_token', data.access_token);
}

// Mengubah format backend ke format yang dipakai halaman React
export async function getStories() {
  const { data } = await api.get('/stories');
  return Promise.all(data.map(async (s) => {
    const { data: chapters } = await api.get(`/stories/${s.id}/chapters`);
    return {
      id: s.id,
      title: s.title,
      synopsis: s.synopsis,
      genre: s.genre,
      author: s.author_username,
      status: s.status === 'completed' ? 'Tamat' : 'Berlanjut',
      reads: '-',
      votes: chapters.reduce((total, c) => total + c.votes_count, 0),
      coverColor: s.cover_url || '#7c2d12',
      chapters: chapters.filter((c) => c.is_published).map((c) => ({
        id: c.id,
        title: c.title,
        date: new Date(c.created_at).toLocaleDateString('id-ID'),
        content: c.narrative_content || '',
      })),
    };
  }));
}

export default api;