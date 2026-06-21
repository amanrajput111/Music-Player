import React from 'react';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './TopBar.css';

const TopBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="topbar glass-header">
      <div className="nav-arrows">
        <button className="arrow-btn" onClick={() => navigate(-1)}>
          <ChevronLeft size={24} />
        </button>
        <button className="arrow-btn" onClick={() => navigate(1)}>
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="auth-actions">
        {user ? (
          <>
            <button className="btn-upgrade">Explore Premium</button>
            <div className="profile-menu">
              <button className="profile-btn" title={user.username}>
                <User size={20} />
              </button>
              <button className="btn-logout" onClick={handleLogout}>Log out</button>
            </div>
          </>
        ) : (
          <>
            <Link to="/register" className="btn-signup">Sign up</Link>
            <Link to="/login" className="btn-primary">Log in</Link>
          </>
        )}
      </div>
    </header>
  );
};

export default TopBar;
