import React from 'react';
import { Home, Search, Library, PlusSquare, Heart, UploadCloud } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <div className="sidebar">
      <div className="logo-container">
        <h2>SpotifyClone</h2>
      </div>
      
      <div className="nav-section">
        <Link to="/" className="nav-link active">
          <Home size={24} />
          <span>Home</span>
        </Link>
        <Link to="#" className="nav-link">
          <Search size={24} />
          <span>Search</span>
        </Link>
        <Link to="#" className="nav-link">
          <Library size={24} />
          <span>Your Library</span>
        </Link>
      </div>

      <div className="nav-section mt-4">
        {user?.role === 'artist' && (
          <Link to="/upload" className="nav-link">
            <div className="icon-box" style={{ backgroundColor: 'var(--accent)', color: '#000' }}>
              <UploadCloud size={16} />
            </div>
            <span>Studio / Upload</span>
          </Link>
        )}
        <Link to="#" className="nav-link">
          <div className="icon-box plus">
            <PlusSquare size={16} />
          </div>
          <span>Create Playlist</span>
        </Link>
        <Link to="#" className="nav-link">
          <div className="icon-box heart">
            <Heart size={16} fill="white" />
          </div>
          <span>Liked Songs</span>
        </Link>
      </div>

      <hr className="divider" />
      
      <div className="playlist-scroll">
        <p className="playlist-item">My Playlist #1</p>
        <p className="playlist-item">Chill Vibes</p>
        <p className="playlist-item">Workout 2024</p>
      </div>
    </div>
  );
};

export default Sidebar;
