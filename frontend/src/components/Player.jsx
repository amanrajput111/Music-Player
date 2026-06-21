import React, { useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Mic2, MonitorSpeaker, ListMusic, Maximize2 } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import './Player.css';

const formatTime = (timeInSeconds) => {
  if (isNaN(timeInSeconds)) return "0:00";
  const m = Math.floor(timeInSeconds / 60);
  const s = Math.floor(timeInSeconds % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
};

const Player = () => {
  const { currentTrack, isPlaying, progress, currentTime, duration, togglePlay, seek, setVolume } = usePlayer();
  const progressRef = useRef(null);
  const volumeRef = useRef(null);

  const handleProgressClick = (e) => {
    if (!progressRef.current || !duration) return;
    const rect = progressRef.current.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    seek(percent * duration);
  };

  const handleVolumeClick = (e) => {
    if (!volumeRef.current) return;
    const rect = volumeRef.current.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    setVolume(Math.max(0, Math.min(1, percent)));
  };

  if (!currentTrack) {
    return (
      <footer className="player-container">
        <div className="now-playing">
          <div className="album-art placeholder-art"></div>
          <div className="track-info">
            <div className="track-name">No track playing</div>
            <div className="artist-name">Select a song</div>
          </div>
        </div>
        <div className="player-controls-container">
          <div className="player-controls">
            <button className="control-btn subtle" disabled><Shuffle size={16} /></button>
            <button className="control-btn" disabled><SkipBack size={20} /></button>
            <button className="control-btn play-btn" disabled><Play size={20} fill="black" /></button>
            <button className="control-btn" disabled><SkipForward size={20} /></button>
            <button className="control-btn subtle" disabled><Repeat size={16} /></button>
          </div>
          <div className="progress-container">
            <span className="time">0:00</span>
            <div className="progress-bar"><div className="progress-fill" style={{ width: '0%' }}></div></div>
            <span className="time">0:00</span>
          </div>
        </div>
        <div className="extra-controls"></div>
      </footer>
    );
  }

  return (
    <footer className="player-container animate-fade-in">
      <div className="now-playing">
        <div className="album-art placeholder-art"></div>
        <div className="track-info">
          <div className="track-name">{currentTrack.title}</div>
          <div className="artist-name">Unknown Artist</div>
        </div>
      </div>

      <div className="player-controls-container">
        <div className="player-controls">
          <button className="control-btn subtle"><Shuffle size={16} /></button>
          <button className="control-btn"><SkipBack size={20} /></button>
          <button className="control-btn play-btn" onClick={togglePlay}>
            {isPlaying ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" />}
          </button>
          <button className="control-btn"><SkipForward size={20} /></button>
          <button className="control-btn subtle"><Repeat size={16} /></button>
        </div>
        <div className="progress-container">
          <span className="time">{formatTime(currentTime)}</span>
          <div className="progress-bar" ref={progressRef} onClick={handleProgressClick}>
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="time">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="extra-controls">
        <button className="control-btn subtle"><Mic2 size={16} /></button>
        <button className="control-btn subtle"><ListMusic size={16} /></button>
        <button className="control-btn subtle"><MonitorSpeaker size={16} /></button>
        <div className="volume-control">
          <button className="control-btn subtle"><Volume2 size={16} /></button>
          <div className="volume-bar" ref={volumeRef} onClick={handleVolumeClick}>
            <div className="volume-fill" style={{ width: '100%' }}></div>
          </div>
        </div>
        <button className="control-btn subtle"><Maximize2 size={16} /></button>
      </div>
    </footer>
  );
};

export default Player;
