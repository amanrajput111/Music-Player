import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { usePlayer } from '../context/PlayerContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();
  const { playTrack } = usePlayer();
  const [albums, setAlbums] = useState([]);
  const [musics, setMusics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [albumRes, musicRes] = await Promise.all([
          api.get('/music/albums'),
          api.get('/music')
        ]);
        setAlbums(albumRes.data.albums || []);
        setMusics(musicRes.data.musics || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [user]);

  if (!user) {
    return (
      <div className="home-container animate-fade-in">
        <div className="welcome-banner">
          <h1>Welcome to SpotifyClone</h1>
          <p>Please log in or sign up to listen to your favorite music and albums.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container animate-fade-in">
      <h2 className="section-title">Good Evening, {user.username}</h2>

      <section className="category-section">
        <div className="section-header">
          <h3>Featured Albums</h3>
          <span className="show-all">Show all</span>
        </div>
        <div className="grid-container">
          {loading ? (
            <p>Loading albums...</p>
          ) : albums.length > 0 ? (
            albums.map(album => (
              <Card 
                key={album._id} 
                title={album.title} 
                description={`By ${album.artist?.username || 'Unknown Artist'}`} 
                onClick={() => {
                  // If we had an album detail page, we would navigate there.
                  // For now, if an album has musics, play the first one.
                  if (album.musics && album.musics.length > 0) {
                    const firstTrack = musics.find(m => m._id === album.musics[0]);
                    if (firstTrack) playTrack(firstTrack);
                  }
                }}
              />
            ))
          ) : (
            <p className="empty-state">No albums available right now.</p>
          )}
        </div>
      </section>

      <section className="category-section">
        <div className="section-header">
          <h3>Recent Tracks</h3>
          <span className="show-all">Show all</span>
        </div>
        <div className="grid-container">
          {loading ? (
            <p>Loading tracks...</p>
          ) : musics.length > 0 ? (
            musics.slice(0, 6).map(music => (
              <Card 
                key={music._id} 
                title={music.title} 
                description="Single Track" 
                onClick={() => playTrack(music)}
              />
            ))
          ) : (
            <p className="empty-state">No tracks available right now.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
