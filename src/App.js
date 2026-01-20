import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate
} from 'react-router-dom';
import './App.css';
import Dashboard from './pages/Dashboard';

function App() {
  const [user, setUser] = useState(null);
  const [isLoginView, setIsLoginView] = useState(true);

  useEffect(() => {
    const email = localStorage.getItem('email');
    const token = localStorage.getItem('token');
    if (email && token) setUser(email);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
  };

  const AuthForm = () => {
    const navigate = useNavigate();

    const handleSubmit = async e => {
      e.preventDefault();
      const email = e.target.email.value;
      const password = e.target.password.value;

      const endpoint = isLoginView ? 'login' : 'register';

      try {
        const res = await fetch(`http://localhost:5000/${endpoint}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        const data = await res.json();
          if (!res.ok) {
          alert(data.message);
          return;
        }

        if (isLoginView) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('email', data.email);
          setUser(data.email);
          navigate('/dashboard');
        } else {
          alert('Регистрация успешна');
          setIsLoginView(true);
        }
      } catch (err) {
        alert('Ошибка сети: ' + err.message);
      }
    };

    return (
      <div className="app">
        <div className="auth-card">
          <h1>{isLoginView ? 'Sign in' : 'Register'}</h1>

          <form onSubmit={handleSubmit}>
            <input name="email" type="email" placeholder="Email" required />
            <input name="password" type="password" placeholder="Password" required />

            <div className="button-group">
              <button type="submit">
                {isLoginView ? 'Sign in' : 'Register'}
              </button>
              <button type="button" onClick={() => setIsLoginView(!isLoginView)}>
                {isLoginView ? 'Create account' : 'Back to login'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={user ? <Navigate to="/dashboard" /> : <AuthForm />}
        />
        <Route
          path="/dashboard"
          element={
            user ? (
              <Dashboard userEmail={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
