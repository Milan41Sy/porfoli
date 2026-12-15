import React, { useEffect, useState } from 'react';
import { Command, Menu, Volume2, VolumeX, X, Zap } from 'lucide-react';
import { NAV_ITEMS, OWNER_PROFILE } from '../data/portfolio';
import { soundEngine } from '../audio/soundEngine';

interface FloatingNavProps {
  muted: boolean;
  onToggleMute: () => void;
  glitchMode: boolean;
  onToggleGlitch: () => void;
  onOpenCommandPalette: () => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({
  muted,
  onToggleMute,
  glitchMode,
  onToggleGlitch,
  onOpenCommandPalette,
}) => {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const scrollBottom = window.scrollY + window.innerHeight;
      const docEnd = document.documentElement.scrollHeight;
      if (scrollBottom >= docEnd - 40) {
        setActiveId(NAV_ITEMS[NAV_ITEMS.length - 1].id);
        return;
      }

      const offset = window.scrollY + window.innerHeight * 0.35;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= offset) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navigateTo = (id: string) => {
    soundEngine.playClick();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          zIndex: 1200,
          background: 'rgba(255, 255, 255, 0.05)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${scrollProgress}%`,
            background: '#FF2638',
            boxShadow: '0 0 14px rgba(255, 38, 56, 0.8)',
            transition: 'width 0.08s linear',
          }}
        />
      </div>

      {/* Floating Minimal Dark Bar */}
      <header
        style={{
          position: 'fixed',
          top: 14,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(1320px, calc(100% - 24px))',
          zIndex: 1100,
          background: 'rgba(8, 8, 8, 0.84)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        {/* Brand Logo: MILAN */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          onMouseEnter={() => soundEngine.playHover()}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
            color: '#EAEAEA',
          }}
        >
          <span className="status-pulse" />
          <span
            className="font-display"
            style={{
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: '0.06em',
              lineHeight: 1,
            }}
          >
            {OWNER_PROFILE.brand}
            <span style={{ color: '#FF2638' }}>.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                onMouseEnter={() => soundEngine.playHover()}
                className="font-mono-tech"
                style={{
                  background: active ? 'rgba(255, 38, 56, 0.14)' : 'transparent',
                  border: active ? '1px solid rgba(255, 38, 56, 0.55)' : '1px solid transparent',
                  color: active ? '#FF2638' : '#858585',
                  padding: '6px 10px',
                  fontSize: 10.5,
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease, border-color 0.2s ease, background 0.2s ease',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* System Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onOpenCommandPalette();
            }}
            className="font-mono-tech nav-cmd-btn"
            title="Command Palette (Ctrl+K)"
            aria-label="Open Command Palette"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 10px',
              background: '#111111',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              color: '#EAEAEA',
              fontSize: 10,
              letterSpacing: '0.1em',
              cursor: 'pointer',
            }}
          >
            <Command size={12} color="#FF2638" />
            <span className="nav-cmd-label">CTRL+K</span>
          </button>

          <button
            type="button"
            onClick={onToggleGlitch}
            className="font-mono-tech"
            aria-label="Toggle Glitch Mode"
            title="Toggle Glitch Mode"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '6px 9px',
              background: glitchMode ? 'rgba(255, 38, 56, 0.2)' : '#111111',
              border: `1px solid ${glitchMode ? '#FF2638' : 'rgba(255, 255, 255, 0.12)'}`,
              color: glitchMode ? '#FF2638' : '#858585',
              fontSize: 10,
              cursor: 'pointer',
            }}
          >
            <Zap size={12} />
            <span className="nav-hide-sm">{glitchMode ? 'GLITCH' : 'FX'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="font-mono-tech"
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            title={muted ? 'Unmute audio' : 'Mute audio'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '6px 9px',
              background: '#111111',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              color: muted ? '#858585' : '#EAEAEA',
              fontSize: 10,
              cursor: 'pointer',
            }}
          >
            {muted ? <VolumeX size={13} /> : <Volume2 size={13} color="#FF2638" />}
            <span className="nav-hide-sm">{muted ? 'MUTE' : 'AUDIO'}</span>
          </button>

          <button
            type="button"
            className="mobile-toggle-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => {
              soundEngine.playClick();
              setMobileOpen((prev) => !prev);
            }}
            style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              width: 34,
              height: 30,
              background: '#111111',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              color: '#EAEAEA',
              cursor: 'pointer',
            }}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        aria-hidden={!mobileOpen}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1050,
          background: 'rgba(5, 5, 5, 0.96)',
          backdropFilter: 'blur(16px)',
          padding: '96px 24px 36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? 'auto' : 'none',
          transform: mobileOpen ? 'translateY(0)' : 'translateY(-14px)',
          transition: 'opacity 0.25s ease, transform 0.25s ease',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {NAV_ITEMS.map((item, idx) => {
            const active = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className="font-display"
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  background: active ? 'rgba(255, 38, 56, 0.12)' : '#111111',
                  border: `1px solid ${active ? '#FF2638' : 'rgba(255,255,255,0.08)'}`,
                  color: active ? '#FF2638' : '#EAEAEA',
                  fontSize: 28,
                  fontWeight: 700,
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <span>{item.label}</span>
                <span className="font-mono-tech" style={{ fontSize: 11, color: '#858585' }}>
                  0{idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        <div className="font-mono-tech" style={{ fontSize: 11, color: '#858585', letterSpacing: '0.14em' }}>
          {OWNER_PROFILE.name.toUpperCase()} // {OWNER_PROFILE.location.toUpperCase()}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle-btn {
            display: inline-flex !important;
          }
        }
        @media (max-width: 560px) {
          .nav-cmd-label,
          .nav-hide-sm {
            display: none;
          }
        }
      `}</style>
    </>
  );
};
