import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Zap, Activity, Cpu } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-neon-cyan selection:text-black overflow-x-hidden relative">
      {/* Background Grid Accent */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Retro Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]" />

      <main className="relative z-10 container mx-auto px-4 py-8 flex flex-col items-center min-h-screen">
        {/* Header Section */}
        <header className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="flex flex-col">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-2 mb-2"
            >
              <Zap size={16} className="text-neon-cyan" />
              <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-white/40">ARCADE PROTOTYPE v0.92</span>
            </motion.div>
            
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-display font-extrabold tracking-tighter uppercase leading-[0.8]"
            >
              Neon <span className="text-neon-cyan block md:inline">Snake</span>
            </motion.h1>
          </div>

          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="hidden lg:flex items-center gap-12"
          >
            <div className="flex flex-col items-end">
              <span className="flex items-center gap-2 text-[10px] font-mono text-white/30 mb-1">
                <Activity size={12} /> SYSTEM LOAD
              </span>
              <div className="h-1 w-32 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  animate={{ width: ['20%', '45%', '30%', '60%'] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="h-full bg-neon-green shadow-[0_0_10px_#39ff14]" 
                />
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="flex items-center gap-2 text-[10px] font-mono text-white/30 mb-1">
                <Cpu size={12} /> CORE TEMP
              </span>
              <span className="text-xl font-mono text-neon-pink">38.2°C</span>
            </div>
          </motion.div>
        </header>

        {/* Content Grid */}
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 items-start">
          {/* Game Window */}
          <section className="flex flex-col items-center">
             <motion.div
               initial={{ y: 40, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.3 }}
               className="w-full bg-black/40 backdrop-blur-md rounded-3xl border border-white/5 p-8 shadow-2xl relative overflow-hidden group"
             >
                {/* Decorative Brackets */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-neon-cyan/40 scale-75 m-4" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neon-cyan/40 scale-75 m-4" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-neon-cyan/40 scale-75 m-4" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-neon-cyan/40 scale-75 m-4" />
                
                <SnakeGame />
             </motion.div>
          </section>

          {/* Sidebar Area */}
          <aside className="flex flex-col gap-8">
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <MusicPlayer />
            </motion.div>

            {/* Additional "System" Stats / Flair */}
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="p-6 bg-white/5 rounded-2xl border border-white/10 font-mono"
            >
              <h4 className="text-[10px] uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" /> Live Terminal
              </h4>
              <div className="space-y-2 text-[11px] leading-relaxed">
                <p className="text-neon-cyan">{'>'} Connecting to neural_net...</p>
                <p className="text-white/60">{'>'} Fetching latest beats...</p>
                <p className="text-white/60">{'>'} Initializing high-speed game logic.</p>
                <p className="text-white/80 font-bold">{'>'} READY FOR INPUT.</p>
              </div>
            </motion.div>
          </aside>
        </div>

        {/* Footer */}
        <footer className="mt-auto pt-16 pb-8 w-full border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-white/20 text-[10px] font-mono uppercase tracking-[0.3em]">
          <span>© 2026 NEON_ARCADE INDUSTRIES</span>
          <div className="flex gap-8">
             <span className="hover:text-neon-cyan transition-colors cursor-help">RECORDS</span>
             <span className="hover:text-neon-pink transition-colors cursor-help">PATCH_NOTES</span>
             <span className="hover:text-neon-green transition-colors cursor-help">NEURAL_SYNC_LEVEL_04</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
