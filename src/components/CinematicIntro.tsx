import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { OWNER_PROFILE } from '../data/portfolio';
import { soundEngine } from '../audio/soundEngine';
import { MagneticWrap } from './MagneticButton';

interface CinematicIntroProps {
  onEnter: (targetSection?: string) => void;
  muted: boolean;
  onToggleMute: () => void;
}

const TERMINAL_STEPS = [
  'LOADING PERSONALITY...',
  'LOADING PROJECTS...',
  'LOADING SKILLS...',
  'IDENTITY VERIFIED.',
];

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  onEnter,
  muted,
  onToggleMute,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [logoReady, setLogoReady] = useState(false);
  const [glitchBurst, setGlitchBurst] = useState(false);
  const [exiting, setExiting] = useState(false);

  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  // Lightweight 2D perspective cyber-grid camera background
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5 + pointerRef.current.x * 28;
      const horizonY = h * 0.48 + pointerRef.current.y * 18;

      // Subtle horizon glow
      const grad = ctx.createRadialGradient(cx, horizonY, 8, cx, horizonY, Math.max(w, h) * 0.55);
      grad.addColorStop(0, 'rgba(255, 38, 56, 0.16)');
      grad.addColorStop(0.5, 'rgba(255, 38, 56, 0.03)');
      grad.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Perspective floor lines
      ctx.strokeStyle = 'rgba(255, 38, 56, 0.14)';
      ctx.lineWidth = 1;
      for (let i = -8; i <= 8; i += 1) {
        ctx.beginPath();
        ctx.moveTo(cx + i * 24, horizonY);
        ctx.lineTo(cx + i * 190, h + 40);
        ctx.stroke();
      }

      // Moving horizontal scan depth lines
      const rows = 10;
      for (let r = 0; r < rows; r += 1) {
        const progress = ((r / rows) + (t * 0.18)) % 1;
        const y = horizonY + Math.pow(progress, 2.2) * (h - horizonY + 20);
        ctx.strokeStyle = `rgba(255, 38, 56, ${0.04 + progress * 0.16})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      if (!reducedMotion) {
        t += 0.016;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Character-by-character terminal sequence
  useEffect(() => {
    if (logoReady) return;
    if (stepIndex >= TERMINAL_STEPS.length) {
      setGlitchBurst(true);
      const readyTimer = window.setTimeout(() => {
        setLogoReady(true);
      }, 150);
      const burstOffTimer = window.setTimeout(() => {
        setGlitchBurst(false);
      }, 520);
      return () => {
        clearTimeout(readyTimer);
        clearTimeout(burstOffTimer);
      };
    }

    const currentLine = TERMINAL_STEPS[stepIndex];
    if (charCount < currentLine.length) {
      const timer = window.setTimeout(() => {
        setCharCount((c) => c + 1);
      }, 16);
      return () => clearTimeout(timer);
    }

    const nextTimer = window.setTimeout(() => {
      setStepIndex((s) => s + 1);
      setCharCount(0);
    }, 110);

    return () => clearTimeout(nextTimer);
  }, [stepIndex, charCount, logoReady]);

  const handleLaunch = (section?: string) => {
    if (exiting) return;
    soundEngine.playBoot();
    if (!muted) {
      soundEngine.startAmbient();
    }
    setExiting(true);
    window.setTimeout(() => {
      onEnter(section);
    }, 460);
  };

  const launchRef = useRef(handleLaunch);
  launchRef.current = handleLaunch;

  // Allow Escape to skip intro immediately without re-subscribing every render
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        launchRef.current();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  const progressRatio = logoReady
    ? 100
    : Math.min(99, Math.round(((stepIndex + (charCount / 22)) / TERMINAL_STEPS.length) * 100));

  return (
    <div
      onMouseMove={handleMouseMove}
      className="scanlines"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 5000,
        background: '#050505',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(18px, 4vw, 48px)',
        opacity: exiting ? 0 : 1,
        transform: exiting ? 'scale(1.1)' : 'scale(1)',
        filter: glitchBurst ? 'contrast(1.3) drop-shadow(-4px 0 0 rgba(255,38,56,0.65))' : 'none',
        transition:
          'opacity 0.46s cubic-bezier(0.22, 1, 0.36, 1), transform 0.46s cubic-bezier(0.22, 1, 0.36, 1)',
        overflowY: 'auto',
      }}
    >
      <canvas
        ref={bgCanvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div className="scan-beam" aria-hidden="true" />

      {/* Top System Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div
          className="font-mono-tech"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            fontSize: 11,
            color: '#FF2638',
            letterSpacing: '0.18em',
          }}
        >
          <span className="status-pulse" />
          SYSTEM INITIALIZING... [{String(progressRatio).padStart(3, '0')}%]
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={onToggleMute}
            className="btn-brutal-outline"
            style={{ padding: '8px 13px', fontSize: 10.5 }}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
          >
            {muted ? <VolumeX size={13} /> : <Volume2 size={13} color="#FF2638" />}
            <span>{muted ? 'MUTED' : 'SOUND ON'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleLaunch()}
            className="btn-brutal-outline"
            style={{ padding: '8px 14px', fontSize: 10.5 }}
          >
            [ SKIP INTRO ]
          </button>
        </div>
      </div>

      {/* Center Terminal & Distorted Digital Logo */}
      <div
        style={{
          width: 'min(980px, 100%)',
          margin: '20px auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div
          className="cyber-panel cyber-brackets font-mono-tech"
          style={{
            padding: '16px 20px',
            background: 'rgba(10, 10, 10, 0.88)',
            display: 'flex',
            flexDirection: 'column',
            gap: 7,
            fontSize: 'clamp(11px, 1.3vw, 13.5px)',
            minHeight: 124,
          }}
        >
          {TERMINAL_STEPS.map((line, idx) => {
            if (idx > stepIndex) return null;
            const text = idx < stepIndex ? line : line.slice(0, charCount);
            const isVerified = idx === TERMINAL_STEPS.length - 1 && text === line;
            const isTypingCurrent = idx === stepIndex && !logoReady;

            return (
              <div
                key={line}
                style={{
                  color: isVerified ? '#FF2638' : '#EAEAEA',
                  fontWeight: isVerified ? 700 : 400,
                }}
              >
                <span style={{ color: '#FF2638', marginRight: 10 }}>&gt;</span>
                {text}
                {isTypingCurrent && (
                  <span
                    style={{
                      display: 'inline-block',
                      width: 8,
                      height: 13,
                      background: '#FF2638',
                      marginLeft: 4,
                      verticalAlign: 'middle',
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            opacity: logoReady ? 1 : 0.14,
            transform: logoReady ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.985)',
            transition: 'opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div
            className="font-mono-tech"
            style={{
              fontSize: 11,
              letterSpacing: '0.24em',
              color: '#858585',
              marginBottom: 8,
            }}
          >
            DIGITAL IDENTITY // {OWNER_PROFILE.name.toUpperCase()}
          </div>

          <h1
            className="font-display"
            style={{
              margin: '0 0 12px 0',
              fontSize: 'clamp(4.4rem, 13vw, 9.6rem)',
              lineHeight: 0.84,
              fontWeight: 800,
              color: '#EAEAEA',
            }}
          >
            <span className="glitch-title" data-text={OWNER_PROFILE.brand}>
              {OWNER_PROFILE.brand}
            </span>
            <span style={{ color: '#FF2638' }}>.</span>
          </h1>

          <div
            className="font-display"
            style={{
              fontSize: 'clamp(1.7rem, 4.2vw, 3.3rem)',
              lineHeight: 0.96,
              fontWeight: 700,
              color: '#EAEAEA',
              marginBottom: 10,
            }}
          >
            NOT BUILT TO FOLLOW.
            <br />
            <span style={{ color: '#FF2638' }}>BUILT TO CREATE.</span>
          </div>

          <p
            className="font-mono-tech"
            style={{
              margin: '0 0 26px 0',
              fontSize: 'clamp(12px, 1.5vw, 14px)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#858585',
            }}
          >
            {OWNER_PROFILE.introSubtitle}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            <MagneticWrap>
              <button
                type="button"
                className="btn-brutal chamfer-box"
                data-cursor-label="ENTER"
                onMouseEnter={() => soundEngine.playHover()}
                onClick={() => handleLaunch('home')}
              >
                [ ENTER MY WORLD ]
              </button>
            </MagneticWrap>
            <MagneticWrap>
              <button
                type="button"
                className="btn-brutal-outline"
                data-cursor-label="PROJECTS"
                onMouseEnter={() => soundEngine.playHover()}
                onClick={() => handleLaunch('projects')}
              >
                [ EXPLORE PROJECTS ]
              </button>
            </MagneticWrap>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry */}
      <div
        className="font-mono-tech"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          fontSize: 10.5,
          letterSpacing: '0.16em',
          color: '#858585',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: 14,
          position: 'relative',
          zIndex: 2,
        }}
      >
        <span>{OWNER_PROFILE.systemTag}</span>
        <span>KERALA, INDIA // IT &apos;28</span>
      </div>
    </div>
  );
};
