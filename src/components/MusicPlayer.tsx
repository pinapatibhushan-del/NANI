import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "Synthwave Dreams v1.2",
    artist: "Neural Nexus AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "var(--color-neon-cyan)"
  },
  {
    id: 2,
    title: "Neon Horizon Protocol",
    artist: "CyberCore Generator",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "var(--color-neon-pink)"
  },
  {
    id: 3,
    title: "Velocity Shift .exe",
    artist: "GlitchMind AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "var(--color-neon-purple)"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.error("Audio playback failed:", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipTrack = (direction: 'next' | 'prev') => {
    let nextIndex = direction === 'next' ? currentTrackIndex + 1 : currentTrackIndex - 1;
    if (nextIndex >= TRACKS.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = TRACKS.length - 1;
    
    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
    setProgress(0);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.url;
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log("Auto-play blocked or failed", err));
      }
    }
  }, [currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnd = () => {
    skipTrack('next');
  };

  return (
    <div className="w-full max-w-[400px] p-6 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden relative group">
      {/* Visualizer Mockup */}
      <div className="flex items-end justify-center gap-[2px] h-12 mb-6">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              height: isPlaying ? [10, Math.random() * 40 + 10, 10] : 4
            }}
            transition={{
              repeat: Infinity,
              duration: 0.5 + Math.random(),
              ease: "easeInOut"
            }}
            className="w-1 bg-neon-cyan/40 rounded-full"
            style={{ backgroundColor: i % 2 === 0 ? currentTrack.color : 'rgba(255,255,255,0.1)' }}
          />
        ))}
      </div>

      {/* Info */}
      <div className="text-center mb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTrack.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
          >
            <h3 className="text-xl font-display font-bold tracking-tight text-white mb-1">
              {currentTrack.title}
            </h3>
            <p className="text-xs font-mono text-white/40 uppercase tracking-[0.2em]">
              {currentTrack.artist}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      {/* Progress Bar */}
      <div className="relative h-1 bg-white/10 rounded-full mb-8 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-neon-cyan shadow-[0_0_10px_#00ffff]"
          style={{ width: `${progress}%`, backgroundColor: currentTrack.color }}
          animate={{ boxShadow: isPlaying ? `0 0 15px ${currentTrack.color}` : 'none' }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-8">
        <button 
          onClick={() => skipTrack('prev')}
          className="text-white/60 hover:text-white transition-colors"
        >
          <SkipBack size={24} />
        </button>
        
        <button
          onClick={togglePlay}
          className="w-16 h-16 flex items-center justify-center rounded-full bg-white text-black hover:scale-105 active:scale-95 transition-all shadow-xl"
          style={{ backgroundColor: 'white' }}
        >
          {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} className="translate-x-0.5" fill="currentColor" />}
        </button>

        <button 
          onClick={() => skipTrack('next')}
          className="text-white/60 hover:text-white transition-colors"
        >
          <SkipForward size={24} />
        </button>
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
        <div className="flex items-center gap-2 text-white/40">
          <Music size={14} />
          <span className="text-[10px] font-mono uppercase tracking-widest">3 Tracks Available</span>
        </div>
        <div className="flex items-center gap-2 text-white/40">
          <Volume2 size={14} />
          <span className="text-[10px] font-mono uppercase tracking-widest">Stereo.AI</span>
        </div>
      </div>

      {/* Aesthetic Accents */}
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <div className="text-[60px] font-bold font-display rotate-12">0{currentTrack.id}</div>
      </div>
    </div>
  );
}
