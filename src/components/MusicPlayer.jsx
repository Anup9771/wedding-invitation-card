import React, { useEffect, useRef, useState } from 'react';

const MusicPlayer = () => {
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = 0.4;
    const tryPlay = () => {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    };
    // Try autoplay, fallback on first user interaction
    tryPlay();
    document.addEventListener('click', tryPlay, { once: true });
    return () => document.removeEventListener('click', tryPlay);
  }, []);

  const toggleMute = () => {
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <>
      <audio ref={audioRef} src="/assets/wedding.mp3" loop />
      <button
        onClick={toggleMute}
        title={isMuted ? 'Unmute Music' : 'Mute Music'}
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          right: '1.5rem',
          zIndex: 9999,
          width: '3.2rem',
          height: '3.2rem',
          borderRadius: '50%',
          background: 'rgba(139,0,0,0.85)',
          border: '2px solid #FFD700',
          color: '#FFD700',
          fontSize: '1.4rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 16px rgba(212,175,55,0.5)',
          backdropFilter: 'blur(6px)',
          transition: 'transform 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        {isMuted ? '🔇' : '🎵'}
      </button>
    </>
  );
};

export default MusicPlayer;
