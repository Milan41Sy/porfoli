import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CONTACT_DATA, OWNER_PROFILE } from '../data/portfolio';
import { soundEngine } from '../audio/soundEngine';
import { Hero3DCanvas } from './Hero3DCanvas';
import { MagneticWrap } from './MagneticButton';

interface HeroSectionProps {
  introDone: boolean;
}

const MARQUEE_ITEMS = [
  'MILAN SUNNY',
  'INFORMATION TECHNOLOGY',
  'CLOUD & DEVOPS',
  'MACHINE LEARNING',
  '3D WEB SYSTEMS',
  'NOT BUILT TO FOLLOW · BUILT TO CREATE',
];

export const HeroSection: React.FC<HeroSectionProps> = ({ introDone }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const parallaxRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!introDone) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [introDone]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseRef.current = { x: nx, y: ny };
    if (coordsRef.current) {
      coordsRef.current.textContent = `PARALLAX [ X:${nx.toFixed(2)} // Y:${ny.toFixed(2)} ]`;
    }

    if (parallaxRef.current) {
      parallaxRef.current.style.transform = `translate3d(${nx * 10}px, ${ny * 8}px, 0)`;
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="industrial-grid"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(96px, 12vh, 132px) clamp(20px, 5vw, 56px) 0',
        background: 'radial-gradient(circle at 78% 36%, rgba(255, 38, 56, 0.12) 0%, rgba(5, 5, 5, 1) 58%)',
        overflow: 'hidden',
      }}
    >
      <div className="container-max" style={{ flex: 1, display: 'grid', alignItems: 'center', minWidth: 0 }}>
        <div className="hero-grid" style={{ width: '100%' }}>
          {/* Left Side: Identity & Statement */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div
              className="hero-reveal font-mono-tech"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 12,
                fontSize: 11,
                letterSpacing: '0.18em',
                color: '#858585',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  color: '#EAEAEA',
                  padding: '5px 10px',
                  background: '#111111',
                  border: '1px solid rgba(255, 38, 56, 0.4)',
                }}
              >
                <span className="status-pulse" />
                SYSTEM STATUS: {OWNER_PROFILE.systemStatus}
              </span>
              <span>{OWNER_PROFILE.location.toUpperCase()} // IT &apos;28</span>
            </div>

            <div className="hero-reveal">
              <div
                className="font-display"
                style={{
                  fontSize: 'clamp(3.8rem, 8.6vw, 7.2rem)',
                  lineHeight: 0.85,
                  fontWeight: 800,
                  color: '#EAEAEA',
                  letterSpacing: '-0.02em',
                }}
              >
                <span className="glitch-title" data-text={OWNER_PROFILE.firstName}>
                  {OWNER_PROFILE.firstName}
                </span>
                <br />
                <span>
                  {OWNER_PROFILE.lastName}
                  <span style={{ color: '#FF2638' }}>.</span>
                </span>
              </div>
            </div>

            <h1
              className="hero-reveal font-grotesk"
              style={{
                margin: 0,
                fontSize: 'clamp(1.75rem, 3.4vw, 2.85rem)',
                lineHeight: 1.04,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: '#EAEAEA',
              }}
            >
              &ldquo;{OWNER_PROFILE.heroTitleLines[0]}
              <br />
              <span style={{ color: '#FF2638' }}>{OWNER_PROFILE.heroTitleLines[1]}</span>&rdquo;
            </h1>

            <p
              className="hero-reveal"
              style={{
                margin: 0,
                maxWidth: 560,
                fontSize: 'clamp(15px, 1.4vw, 17px)',
                lineHeight: 1.65,
                color: '#969696',
              }}
            >
              {OWNER_PROFILE.heroIntro}
            </p>

            <div className="hero-reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 6 }}>
              <MagneticWrap>
                <button
                  type="button"
                  className="btn-brutal chamfer-box"
                  data-cursor-label="EXPLORE"
                  onMouseEnter={() => soundEngine.playHover()}
                  onClick={() => {
                    soundEngine.playClick();
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>EXPLORE PROJECTS</span>
                  <ArrowDown size={14} />
                </button>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href={CONTACT_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brutal-outline"
                  onMouseEnter={() => soundEngine.playHover()}
                  onClick={() => soundEngine.playClick()}
                >
                  <span>GITHUB</span>
                  <ArrowUpRight size={14} color="#FF2638" />
                </a>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href={CONTACT_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brutal-outline"
                  onMouseEnter={() => soundEngine.playHover()}
                  onClick={() => soundEngine.playClick()}
                >
                  <span>LINKEDIN</span>
                  <ArrowUpRight size={14} color="#FF2638" />
                </a>
              </MagneticWrap>
            </div>
          </div>

          {/* Right Side: Interactive 3D Identity Core */}
          <div
            ref={parallaxRef}
            className="hero-reveal"
            style={{
              transition: 'transform 0.14s ease-out',
            }}
          >
            <Hero3DCanvas mouseRef={mouseRef} />
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Strip */}
      <div style={{ marginTop: 26 }}>
        <div
          className="container-max font-mono-tech"
          style={{
            padding: '18px 0',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: 11,
            letterSpacing: '0.16em',
            color: '#858585',
          }}
        >
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              color: '#EAEAEA',
              font: 'inherit',
              letterSpacing: 'inherit',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            SCROLL TO DISCOVER <span style={{ color: '#FF2638' }}>↓</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
            <span ref={coordsRef}>PARALLAX [ X:0.00 // Y:0.00 ]</span>
            <span style={{ color: '#FF2638' }}>SYSTEM STATUS: {OWNER_PROFILE.systemStatus}</span>
          </div>
        </div>

        {/* Full-bleed Industrial Marquee Ticker */}
        <div
          className="marquee-strip font-mono-tech"
          aria-hidden="true"
          style={{
            marginLeft: 'calc(-1 * clamp(20px, 5vw, 56px))',
            marginRight: 'calc(-1 * clamp(20px, 5vw, 56px))',
            fontSize: 10.5,
            letterSpacing: '0.22em',
            color: '#858585',
          }}
        >
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: 18 }}>
                <span>{item}</span>
                <span style={{ color: '#FF2638' }}>//</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
