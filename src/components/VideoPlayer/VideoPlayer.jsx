import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import ReactPlayer from 'react-player';

const PlayerContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #000;
  z-index: 1000;
  display: flex;
  flex-direction: column;
`;

const PlayerHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
`;

const CloseButton = styled.button`
  background: #e50914;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  
  &:hover {
    background: #f40612;
  }
`;

const PlayerWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const VideoPlayerContainer = styled.div`
  width: 100%;
  height: 100%;
  max-width: 1200px;
`;

const VideoPlayer = ({ movie, onClose }) => {
  const playerRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [volume, setVolume] = useState(0.8);
  const [played, setPlayed] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const [duration, setDuration] = useState(0);

  // Get trailer URL or use a sample video
  const getVideoUrl = () => {
    // For demo purposes, using sample videos
    const sampleVideos = [
      'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Rick Roll (always works)
      'https://www.youtube.com/watch?v=jNQXAC9IVRw', // First YouTube video
      'https://www.youtube.com/watch?v=9bZkp7q19f0', // Gangnam Style
    ];
    
    // Return a random sample video for demonstration
    return sampleVideos[Math.floor(Math.random() * sampleVideos.length)];
  };

  const handlePlayPause = () => {
    setPlaying(!playing);
  };

  const handleVolumeChange = (e) => {
    setVolume(parseFloat(e.target.value));
  };

  const handleProgress = (state) => {
    setPlayed(state.played);
  };

  const handleDuration = (duration) => {
    setDuration(duration);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <PlayerContainer>
      <PlayerHeader>
        <h2>{movie?.title || movie?.name || 'Now Playing'}</h2>
        <CloseButton onClick={onClose}>Close</CloseButton>
      </PlayerHeader>
      
      <PlayerWrapper>
        <VideoPlayerContainer>
          <ReactPlayer
            ref={playerRef}
            url={getVideoUrl()}
            playing={playing}
            volume={volume}
            onProgress={handleProgress}
            onDuration={handleDuration}
            width="100%"
            height="100%"
            controls={true}
            config={{
              youtube: {
                playerVars: { showinfo: 1 }
              }
            }}
          />
        </VideoPlayerContainer>
      </PlayerWrapper>
      
      <div style={{ 
        padding: '20px', 
        background: 'rgba(0, 0, 0, 0.8)', 
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <button 
            onClick={handlePlayPause}
            style={{
              background: '#e50914',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '4px',
              cursor: 'pointer',
              marginRight: '10px'
            }}
          >
            {playing ? 'Pause' : 'Play'}
          </button>
          <span>Volume: </span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            style={{ width: '100px' }}
          />
        </div>
        <div>
          {formatTime(played * duration)} / {formatTime(duration)}
        </div>
      </div>
    </PlayerContainer>
  );
};

export default VideoPlayer;