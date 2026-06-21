import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'user' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(formData.username, formData.email, formData.password, formData.role);
      navigate('/');
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div className="home-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <form className="form-container animate-fade-in" onSubmit={handleSubmit}>
        <h1 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '20px', letterSpacing: '-1px' }}>Sign up to start listening</h1>
        
        {error && <div style={{ color: '#f15e6c', backgroundColor: 'rgba(241, 94, 108, 0.1)', padding: '12px', borderRadius: '4px', fontSize: '0.875rem' }}>{error}</div>}

        <div className="form-group">
          <label htmlFor="email">Email address</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            placeholder="name@domain.com" 
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input 
            type="text" 
            id="username" 
            name="username" 
            placeholder="Choose a username" 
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
            placeholder="Create a password" 
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">Account Type</label>
          <select id="role" name="role" value={formData.role} onChange={handleChange}>
            <option value="user">Listener</option>
            <option value="artist">Artist</option>
          </select>
        </div>

        <button type="submit" className="btn-accent" style={{ marginTop: '16px', padding: '14px', fontSize: '1.125rem' }}>
          Sign Up
        </button>

        <hr className="divider" style={{ margin: '24px 0' }} />

        <p style={{ textAlign: 'center', color: 'var(--text-subdued)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--text-base)', textDecoration: 'underline' }}>Log in here</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
