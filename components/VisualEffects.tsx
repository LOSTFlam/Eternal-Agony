
import React from 'react';

export const RainEffect = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
    {[...Array(60)].map((_, i) => (
      <div 
        key={i}
        className="absolute w-[1px] bg-slate-400 opacity-20"
        style={{
          height: `${Math.random() * 80 + 20}px`,
          left: `${Math.random() * 100}%`,
          top: `-100px`,
          animation: `rain ${Math.random() * 1 + 0.5}s linear infinite`,
          animationDelay: `${Math.random() * 2}s`
        }}
      />
    ))}
    <style dangerouslySetInnerHTML={{__html: `
      @keyframes rain {
        0% { transform: translateY(0); opacity: 0; }
        10% { opacity: 0.3; }
        90% { opacity: 0.3; }
        100% { transform: translateY(110vh); opacity: 0; }
      }
    `}} />
  </div>
);

export const FogEffect = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-60">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-800/20 to-transparent animate-fog-flow" style={{ animationDuration: '25s' }} />
    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
    <div className="absolute top-1/4 left-0 w-full h-32 bg-cyan-900/10 blur-3xl rounded-full animate-pulse-slow"></div>
  </div>
);

// ACT II: Labyrinth Effect (Geometric, Disorienting)
export const LabyrinthEffect = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
    {[...Array(15)].map((_, i) => (
      <div 
        key={i}
        className="absolute border border-indigo-500/20"
        style={{
          width: `${Math.random() * 200 + 50}px`,
          height: `${Math.random() * 200 + 50}px`,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          transform: `rotate(${Math.random() * 360}deg)`,
          animation: `labyrinth-float ${Math.random() * 20 + 10}s linear infinite alternate`,
          opacity: 0.3
        }}
      />
    ))}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-50" />
    <style dangerouslySetInnerHTML={{__html: `
      @keyframes labyrinth-float {
        0% { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 0.1; }
        50% { opacity: 0.4; }
        100% { transform: translate(${Math.random() * 50}px, ${Math.random() * 50}px) rotate(45deg) scale(1.2); opacity: 0.1; }
      }
    `}} />
  </div>
);

// ACT III: Rift Chaos (Red, Rising, Violent)
export const RiftChaos = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
    {/* Red static overlay */}
    <div className="absolute inset-0 bg-red-900/10 mix-blend-overlay" />
    
    {[...Array(40)].map((_, i) => (
      <div 
        key={i}
        className="absolute w-1 h-1 bg-red-500 blur-[1px] rounded-full"
        style={{
          left: `${Math.random() * 100}%`,
          bottom: '-10px',
          opacity: 0,
          animation: `rift-rise ${Math.random() * 3 + 2}s ease-in infinite`,
          animationDelay: `${Math.random() * 5}s`
        }}
      />
    ))}
    <style dangerouslySetInnerHTML={{__html: `
      @keyframes rift-rise {
        0% { transform: translateY(0) scale(1); opacity: 0; }
        20% { opacity: 0.8; }
        100% { transform: translateY(-100vh) scale(0); opacity: 0; }
      }
    `}} />
  </div>
);

// FINALE: Cosmic Void (Stars, Ethereal)
export const CosmicVoid = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
    {[...Array(100)].map((_, i) => (
      <div 
        key={i}
        className="absolute bg-white rounded-full"
        style={{
          width: Math.random() > 0.9 ? '3px' : '1px',
          height: Math.random() > 0.9 ? '3px' : '1px',
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          opacity: Math.random(),
          animation: `twinkle ${Math.random() * 5 + 2}s ease-in-out infinite`
        }}
      />
    ))}
    <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 via-transparent to-cyan-900/20 mix-blend-screen" />
    <style dangerouslySetInnerHTML={{__html: `
      @keyframes twinkle {
        0%, 100% { opacity: 0.2; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.5); }
      }
    `}} />
  </div>
);

// Existing sparks, can be used for buttons or heavy scenes
export const TextSparks = ({ width = "100%" }: { width?: string }) => {
  const sparks = [...Array(10)].map((_, i) => ({
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    tx: `${(Math.random() - 0.5) * 30}px`, 
  }));

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ width }}>
      {sparks.map((s, i) => (
        <div
          key={i}
          className="spark"
          style={{
            left: s.left,
            bottom: '10%',
            animationDelay: s.delay,
            // @ts-ignore custom property for css
            '--tx': s.tx
          }}
        />
      ))}
    </div>
  );
};

// New: Musical Notes emanating from a source
export const MelodyParticles = () => {
  const notes = ['♪', '♫', '♩', '♬', '♭', '♮'];
  // Reduced particles from 16 to 7 for cleaner look
  const particles = [...Array(7)].map((_, i) => ({
    char: notes[Math.floor(Math.random() * notes.length)],
    left: `${25 + Math.random() * 50}%`, // More centered
    delay: `${Math.random() * 10}s`,
    // Much slower duration for smoother effect (15s - 25s)
    duration: `${15 + Math.random() * 10}s`, 
    size: `${0.8 + Math.random() * 1}rem`
  }));

  return (
    <div className="absolute inset-0 pointer-events-none w-full h-full overflow-hidden">
      {particles.map((p, i) => (
        <div
          key={i}
          className="note-anim font-cinzel text-cyan-200/40"
          style={{
            left: p.left,
            bottom: '40%', 
            fontSize: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
            animationName: 'float-note',
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite'
          }}
        >
          {p.char}
        </div>
      ))}
    </div>
  );
};
