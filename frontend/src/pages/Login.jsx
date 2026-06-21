import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // API expects email OR username. We'll pass the input as both for the backend to check
      await login(formData.username, formData.username, formData.password);
      navigate('/');
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div className="home-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <form className="form-container animate-fade-in" onSubmit={handleSubmit}>
        <h1 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '20px', letterSpacing: '-1px' }}>Log in to SpotifyClone</h1>
        
        {error && <div style={{ color: '#f15e6c', backgroundColor: 'rgba(241, 94, 108, 0.1)', padding: '12px', borderRadius: '4px', fontSize: '0.875rem' }}>{error}</div>}

        <div className="form-group">
          <label htmlFor="username">Email or username</label>
          <input 
            type="text" 
            id="username" 
            name="username" 
            placeholder="Email or username" 
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input 
            type="password" 
            id="password" 
            name="password" 
            placeholder="Password" 
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn-accent" style={{ marginTop: '16px', padding: '14px', fontSize: '1.125rem' }}>
          Log In
        </button>

        <hr className="divider" style={{ margin: '24px 0' }} />

        <p style={{ textAlign: 'center', color: 'var(--text-subdued)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--text-base)', textDecoration: 'underline' }}>Sign up for SpotifyClone</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
