import React, { useCallback, useEffect, useState } from 'react';
import { soundEngine } from './audio/soundEngine';
import { CinematicIntro } from './components/CinematicIntro';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { FloatingNav } from './components/FloatingNav';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { JourneySection } from './components/JourneySection';
import { PlaygroundSection } from './components/PlaygroundSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { OWNER_PROFILE } from './data/portfolio';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: 24,
            background: '#050505',
            color: '#EAEAEA',
          }}
        >
          <div className="cyber-panel cyber-brackets" style={{ padding: 32, maxWidth: 460, textAlign: 'center' }}>
            <h2 className="font-display" style={{ fontSize: 36, color: '#FF2638', margin: '0 0 12px 0' }}>
              SYSTEM FAULT
            </h2>
            <p style={{ color: '#858585', marginBottom: 20 }}>{this.state.message}</p>
            <button type="button" className="btn-brutal" onClick={() => window.location.reload()}>
              REBOOT {OWNER_PROFILE.brand}
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [muted, setMuted] = useState(false);
  const [glitchMode, setGlitchMode] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.body.classList.toggle('glitch-mode', glitchMode);
    return () => {
      document.body.classList.remove('glitch-mode');
    };
  }, [glitchMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundEngine.playClick();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      if (next) {
        soundEngine.stopAmbient();
      } else {
        soundEngine.playClick();
        if (introDone) {
          soundEngine.startAmbient();
        }
      }
      return next;
    });
  }, [introDone]);

  const handleToggleGlitch = useCallback(() => {
    soundEngine.playGlitch();
    setGlitchMode((prev) => !prev);
  }, []);

  const handleEnterWorld = (targetSection?: string) => {
    setIntroDone(true);
    if (targetSection) {
      window.setTimeout(() => {
        document.getElementById(targetSection)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  return (
    <ErrorBoundary>
      <div className="noise-overlay" aria-hidden="true" />
      <CustomCursor />

      {!introDone && (
        <CinematicIntro
          onEnter={handleEnterWorld}
          muted={muted}
          onToggleMute={handleToggleMute}
        />
      )}

      <FloatingNav
        muted={muted}
        onToggleMute={handleToggleMute}
        glitchMode={glitchMode}
        onToggleGlitch={handleToggleGlitch}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggleMute={handleToggleMute}
        onToggleGlitch={handleToggleGlitch}
        onNotify={showToast}
      />

      <main>
        <HeroSection introDone={introDone} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <JourneySection />
        <PlaygroundSection glitchMode={glitchMode} onToggleGlitch={handleToggleGlitch} />
        <ContactSection onNotify={showToast} />
      </main>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="font-mono-tech cyber-panel cyber-brackets"
          style={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            zIndex: 7000,
            padding: '10px 16px',
            background: '#0C0C0C',
            color: '#FF2638',
            fontSize: 11,
            letterSpacing: '0.14em',
          }}
        >
          {toast}
        </div>
      )}
    </ErrorBoundary>
  );
}

export default App;
