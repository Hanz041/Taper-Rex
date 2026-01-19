import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProjectList from './pages/ProjectList';
import ProjectDetail from './pages/ProjectDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';
import { useState } from 'react';

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('jwt') || '');
  const handleLogin = (jwt: string) => {
    setToken(jwt);
    localStorage.setItem('jwt', jwt);
  };
  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('jwt');
  };

  if (!token) {
    return (
      <Router>
        <Routes>
          <Route path="/register" element={<Register onRegister={handleLogin} />} />
          <Route path="/*" element={<Login onLogin={handleLogin} />} />
        </Routes>
      </Router>
    );
  }

  // Inject token ke fetch
  window.fetch = ((origFetch) => (input, init) => {
    if (typeof input === 'string' && input.startsWith('http://localhost:3000')) {
      init = init || {};
      init.headers = {
        ...(init.headers || {}),
        Authorization: `Bearer ${token}`,
      };
    }
    return origFetch(input, init);
  })(window.fetch);

  return (
    <Router>
      <div className="w-full flex justify-end p-2 bg-gray-100">
        <button onClick={handleLogout} className="text-xs px-3 py-1 bg-red-100 text-red-600 rounded">Logout</button>
      </div>
      <Routes>
        <Route path="/" element={<ProjectList />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
