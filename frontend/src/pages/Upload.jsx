import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Upload = () => {
  const { user } = useAuth();
  
  // Music Upload State
  const [musicTitle, setMusicTitle] = useState('');
  const [musicFile, setMusicFile] = useState(null);
  const [musicLoading, setMusicLoading] = useState(false);
  const [musicMessage, setMusicMessage] = useState({ type: '', text: '' });

  // Album Create State
  const [albumTitle, setAlbumTitle] = useState('');
  const [availableMusics, setAvailableMusics] = useState([]);
  const [selectedMusics, setSelectedMusics] = useState([]);
  const [albumLoading, setAlbumLoading] = useState(false);
  const [albumMessage, setAlbumMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    // Fetch available musics to select for album
    const fetchMusics = async () => {
      try {
        const res = await api.get('/music');
        // Only show musics uploaded by the current artist if we want, or all musics
        // The backend returns all musics, so we just filter or use all
        setAvailableMusics(res.data.musics || []);
      } catch (error) {
        console.error("Error fetching musics", error);
      }
    };
    if (user?.role === 'artist') {
      fetchMusics();
    }
  }, [user]);

  if (user?.role !== 'artist') {
    return (
      <div className="home-container">
        <h2>Access Denied</h2>
        <p>Only artists can upload music and create albums.</p>
      </div>
    );
  }

  const handleMusicUpload = async (e) => {
    e.preventDefault();
    if (!musicFile || !musicTitle) return;

    setMusicLoading(true);
    setMusicMessage({ type: '', text: '' });

    const formData = new FormData();
    formData.append('title', musicTitle);
    formData.append('music', musicFile);

    try {
      await api.post('/music/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setMusicMessage({ type: 'success', text: 'Music uploaded successfully!' });
      setMusicTitle('');
      setMusicFile(null);
      
      // Refresh available musics
      const res = await api.get('/music');
      setAvailableMusics(res.data.musics || []);
    } catch (error) {
      setMusicMessage({ type: 'error', text: error.response?.data?.message || 'Upload failed' });
    } finally {
      setMusicLoading(false);
    }
  };

  const handleAlbumCreate = async (e) => {
    e.preventDefault();
    if (!albumTitle || selectedMusics.length === 0) return;

    setAlbumLoading(true);
    setAlbumMessage({ type: '', text: '' });

    try {
      await api.post('/music/album', {
        title: albumTitle,
        musics: selectedMusics
      });
      setAlbumMessage({ type: 'success', text: 'Album created successfully!' });
      setAlbumTitle('');
      setSelectedMusics([]);
    } catch (error) {
      setAlbumMessage({ type: 'error', text: error.response?.data?.message || 'Album creation failed' });
    } finally {
      setAlbumLoading(false);
    }
  };

  const toggleMusicSelection = (id) => {
    if (selectedMusics.includes(id)) {
      setSelectedMusics(selectedMusics.filter(musicId => musicId !== id));
    } else {
      setSelectedMusics([...selectedMusics, id]);
    }
  };

  return (
    <div className="home-container animate-fade-in" style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
      
      {/* Upload Music Form */}
      <div className="form-container" style={{ margin: '0', flex: '1', minWidth: '300px' }}>
        <h2 style={{ marginBottom: '20px' }}>Upload Single Track</h2>
        
        {musicMessage.text && (
          <div style={{ color: musicMessage.type === 'error' ? '#f15e6c' : '#1db954', marginBottom: '16px' }}>
            {musicMessage.text}
          </div>
        )}

        <form onSubmit={handleMusicUpload} className="form-group">
          <label htmlFor="musicTitle">Track Title</label>
          <input 
            type="text" 
            id="musicTitle"
            value={musicTitle}
            onChange={(e) => setMusicTitle(e.target.value)}
            required 
            placeholder="Enter track title"
          />

          <label htmlFor="musicFile" style={{ marginTop: '16px' }}>Audio File</label>
          <input 
            type="file" 
            id="musicFile"
            accept="audio/*"
            onChange={(e) => setMusicFile(e.target.files[0])}
            required 
          />

          <button type="submit" className="btn-accent" style={{ marginTop: '24px' }} disabled={musicLoading}>
            {musicLoading ? 'Uploading...' : 'Upload Track'}
          </button>
        </form>
      </div>

      {/* Create Album Form */}
      <div className="form-container" style={{ margin: '0', flex: '1', minWidth: '300px' }}>
        <h2 style={{ marginBottom: '20px' }}>Create Album</h2>
        
        {albumMessage.text && (
          <div style={{ color: albumMessage.type === 'error' ? '#f15e6c' : '#1db954', marginBottom: '16px' }}>
            {albumMessage.text}
          </div>
        )}

        <form onSubmit={handleAlbumCreate} className="form-group">
          <label htmlFor="albumTitle">Album Title</label>
          <input 
            type="text" 
            id="albumTitle"
            value={albumTitle}
            onChange={(e) => setAlbumTitle(e.target.value)}
            required 
            placeholder="Enter album title"
          />

          <label style={{ marginTop: '16px' }}>Select Tracks for Album</label>
          <div style={{ maxHeight: '200px', overflowY: 'auto', background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '4px' }}>
            {availableMusics.length === 0 ? (
              <p style={{ color: 'var(--text-subdued)', fontSize: '0.875rem' }}>No tracks available. Upload tracks first.</p>
            ) : (
              availableMusics.map(music => (
                <div key={music._id} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <input 
                    type="checkbox" 
                    id={`music-${music._id}`}
                    checked={selectedMusics.includes(music._id)}
                    onChange={() => toggleMusicSelection(music._id)}
                  />
                  <label htmlFor={`music-${music._id}`} style={{ cursor: 'pointer', fontWeight: 'normal' }}>
                    {music.title}
                  </label>
                </div>
              ))
            )}
          </div>

          <button type="submit" className="btn-accent" style={{ marginTop: '24px' }} disabled={albumLoading}>
            {albumLoading ? 'Creating...' : 'Create Album'}
          </button>
        </form>
      </div>

    </div>
  );
};

export default Upload;
