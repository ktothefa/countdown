import React, { useState, useEffect, useRef } from 'react';
import { Music, Disc } from 'lucide-react';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoaded, setAudioLoaded] = useState(false);
  const audioRef = useRef(null);

  // Candidate audio files in priority order
  const audioSources = [
    '/best-you-ever-had.webm',
    '/best-you-ever-had.mp3',
    '/music.mp3',
    'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-lofi-113426.mp3'
  ];

  const currentSourceIndexRef = useRef(0);

  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'auto';

    audio.src = audioSources[0];
    audioRef.current = audio;

    const handleCanPlay = () => setAudioLoaded(true);
    const handleError = () => {
      currentSourceIndexRef.current += 1;
      if (currentSourceIndexRef.current < audioSources.length) {
        audio.src = audioSources[currentSourceIndexRef.current];
        audio.load();
      }
    };

    audio.addEventListener('canplaythrough', handleCanPlay);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audio.removeEventListener('error', handleError);
      audio.pause();
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isPlaying) {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn("Playback prevented or gesture needed", err);
      });
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause Best You Ever Had' : 'Play John Legend - Best You Ever Had'}
        title={isPlaying ? 'Pause: John Legend - Tonight (Best You Ever Had)' : 'Play: John Legend - Tonight (Best You Ever Had)'}
        className={`relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 shadow-sm cursor-pointer ${
          isPlaying
            ? 'bg-gradient-to-r from-[#7A3046] via-[#943F59] to-[#7A3046] text-[#FFF8F6] shadow-md shadow-[#7A3046]/30 border border-[#EFA8B8]/50'
            : 'bg-white/80 text-[#7A3046] hover:bg-white border border-[#EFA8B8]/40 hover:border-[#7A3046]/40'
        }`}
      >
        {isPlaying ? (
          <>
            <Disc className="w-3.5 h-3.5 animate-spin text-[#F8D7DF]" style={{ animationDuration: '4s' }} />
            <span className="truncate max-w-[140px] sm:max-w-none">
              Your fav movie song
            </span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F8D7DF] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFF8F6]"></span>
            </span>
          </>
        ) : (
          <>
            <Music className="w-3.5 h-3.5 text-[#7A3046]" />
            <span className="truncate max-w-[140px] sm:max-w-none">
              🎵 John Legend — Best You Ever Had
            </span>
          </>
        )}
      </button>
    </div>
  );
}
