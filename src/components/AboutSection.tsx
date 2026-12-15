import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Cpu, GraduationCap, MapPin } from 'lucide-react';
import * as THREE from 'three';
import {
  CONTACT_DATA,
  EDUCATION_DATA,
  OWNER_PROFILE,
  VERIFIED_STATS,
} from '../data/portfolio';
import { soundEngine } from '../audio/soundEngine';
import { WebGLStage } from './WebGLStage';

gsap.registerPlugin(ScrollTrigger);

const WireframeIdentityMesh: React.FC<{ hovered: boolean }> = ({ hovered }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.45 + (hovered ? t * 0.4 : 0);
      groupRef.current.position.y = Math.sin(t * 1.4) * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.45;
      ringRef.current.rotation.x = Math.PI / 2.6;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Geometric digital head / helmet core */}
      <mesh position={[0, 0.3, 0]}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshStandardMaterial color="#181818" metalness={0.85} roughness={0.25} flatShading />
      </mesh>
      <mesh position={[0, 0.3, 0]} scale={1.06}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color="#FF2638" wireframe transparent opacity={hovered ? 0.85 : 0.48} />
      </mesh>
      {/* Shoulders plinth */}
      <mesh position={[0, -0.95, 0]}>
        <cylinderGeometry args={[0.7, 1.35, 0.9, 6]} />
        <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.2} wireframe />
      </mesh>
      {/* Orbital scan ring */}
      <mesh ref={ringRef} position={[0, 0.28, 0]}>
        <torusGeometry args={[1.55, 0.018, 12, 72]} />
        <meshStandardMaterial color="#FF2638" emissive="#FF2638" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
};

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [entityMode, setEntityMode] = useState<'wireframe' | 'biometric'>('wireframe');
  const [hovered, setHovered] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const [displayCounts, setDisplayCounts] = useState<string[]>(VERIFIED_STATS.map((s) => s.value));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
            onEnter: () => setStatsVisible(true),
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate verified numeric stats once section scrolls into view
  useEffect(() => {
    if (!statsVisible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = VERIFIED_STATS.map((s) => parseInt(s.value, 10));
    const startTimes = performance.now();
    const duration = 900;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTimes) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayCounts(
        targets.map((target, idx) => {
          const val = Math.round(target * eased);
          return VERIFIED_STATS[idx].value.length === 2
            ? String(val).padStart(2, '0')
            : String(val);
        })
      );
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [statsVisible]);

  return (
    <section id="about" ref={sectionRef} className="section-shell" style={{ background: '#050505' }}>
      <div className="container-max">
        <div className="about-reveal" style={{ marginBottom: 44 }}>
          <div className="section-kicker">01 // BEHIND THE SYSTEM</div>
          <h2 className="section-heading">WHO IS MILAN?</h2>
        </div>

        <div className="split-grid">
          {/* Left: Dark Digital Profile Panel */}
          <div
            className="about-reveal cyber-panel cyber-brackets"
            style={{ padding: 'clamp(20px, 3vw, 28px)', display: 'flex', flexDirection: 'column', gap: 20 }}
          >
            {/* Interactive Avatar Mode Switcher */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span className="font-mono-tech" style={{ fontSize: 10.5, letterSpacing: '0.16em', color: '#FF2638' }}>
                IDENTITY RENDER // {entityMode === 'wireframe' ? '3D MATRIX' : 'BIOMETRIC SCAN'}
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setEntityMode('wireframe');
                  }}
                  className="font-mono-tech"
                  style={{
                    padding: '5px 10px',
                    fontSize: 10,
                    cursor: 'pointer',
                    background: entityMode === 'wireframe' ? 'rgba(255, 38, 56, 0.16)' : '#0B0B0B',
                    border: `1px solid ${entityMode === 'wireframe' ? '#FF2638' : 'rgba(255,255,255,0.1)'}`,
                    color: entityMode === 'wireframe' ? '#FF2638' : '#858585',
                  }}
                >
                  3D MATRIX
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setEntityMode('biometric');
                  }}
                  className="font-mono-tech"
                  style={{
                    padding: '5px 10px',
                    fontSize: 10,
                    cursor: 'pointer',
                    background: entityMode === 'biometric' ? 'rgba(255, 38, 56, 0.16)' : '#0B0B0B',
                    border: `1px solid ${entityMode === 'biometric' ? '#FF2638' : 'rgba(255,255,255,0.1)'}`,
                    color: entityMode === 'biometric' ? '#FF2638' : '#858585',
                  }}
                >
                  BIOMETRIC
                </button>
              </div>
            </div>

            {/* Interactive Visual Viewport */}
            <div
              data-cursor="interactive"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="scanlines"
              style={{
                position: 'relative',
                height: 270,
                background: 'radial-gradient(circle at 50% 45%, rgba(255, 38, 56, 0.14), #080808 72%)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                overflow: 'hidden',
              }}
            >
              {entityMode === 'wireframe' ? (
                <WebGLStage
                  cameraPosition={[0, 0.1, 4.1]}
                  fov={42}
                  dpr={[1, 1.5]}
                  fallbackLabel="3D MATRIX // IDENTITY WIREFRAME"
                >
                  <ambientLight intensity={0.45} />
                  <pointLight position={[2, 3, 3]} intensity={2.6} color="#FF2638" />
                  <pointLight position={[-3, -2, 2]} intensity={1.2} color="#ffffff" />
                  <WireframeIdentityMesh hovered={hovered} />
                </WebGLStage>
              ) : (
                <div
                  className="biometric-glitch"
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    display: 'grid',
                    placeItems: 'center',
                    background: '#050505',
                  }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}avatar.jpg`}
                    alt="Milan Sunny stylized portrait"
                    style={{
                      width: 225,
                      height: 225,
                      objectFit: 'cover',
                      filter: hovered
                        ? 'grayscale(100%) contrast(1.65) brightness(0.66) drop-shadow(0 0 18px rgba(255,38,56,0.55))'
                        : 'grayscale(100%) contrast(1.55) brightness(0.58)',
                      maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 64%)',
                      WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 64%)',
                      transition: 'filter 0.25s ease, transform 0.25s ease',
                      transform: hovered ? 'scale(1.05)' : 'scale(1)',
                    }}
                  />
                  {/* Subtle crimson tint glaze */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'radial-gradient(circle, rgba(255,38,56,0.22) 0%, rgba(5,5,5,0.55) 70%)',
                      mixBlendMode: 'screen',
                      pointerEvents: 'none',
                    }}
                  />
                  {/* Targeting reticle */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      width: 170,
                      height: 170,
                      border: '1px dashed rgba(255, 38, 56, 0.35)',
                      pointerEvents: 'none',
                    }}
                  />
                  <div className="scan-beam" aria-hidden="true" />
                </div>
              )}

              <div
                className="font-mono-tech"
                style={{
                  position: 'absolute',
                  bottom: 10,
                  left: 12,
                  right: 12,
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 10,
                  color: '#858585',
                  zIndex: 3,
                }}
              >
                <span>SUBJECT: {OWNER_PROFILE.name.toUpperCase()}</span>
                <span style={{ color: '#FF2638' }}>VERIFIED</span>
              </div>
            </div>

            {/* Profile Metadata */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingBottom: 10,
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span className="font-mono-tech" style={{ fontSize: 11, color: '#858585' }}>
                  NAME
                </span>
                <span className="font-grotesk" style={{ fontSize: 15, fontWeight: 600, color: '#EAEAEA' }}>
                  {OWNER_PROFILE.name}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 12,
                  paddingBottom: 10,
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span className="font-mono-tech" style={{ fontSize: 11, color: '#858585' }}>
                  IDENTITY
                </span>
                <span className="font-mono-tech" style={{ fontSize: 11.5, color: '#FF2638', textAlign: 'right' }}>
                  {OWNER_PROFILE.identity}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="font-mono-tech" style={{ fontSize: 11, color: '#858585', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={12} color="#FF2638" /> LOCATION
                </span>
                <span style={{ fontSize: 13.5, color: '#EAEAEA' }}>{OWNER_PROFILE.location}</span>
              </div>
            </div>

            {/* Verified Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              {VERIFIED_STATS.map((stat, idx) => (
                <div
                  key={stat.id}
                  style={{
                    padding: '12px 14px',
                    background: '#0A0A0A',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <div className="font-mono-tech" style={{ fontSize: 9.5, color: '#858585', letterSpacing: '0.12em' }}>
                    {stat.label}
                  </div>
                  <div className="font-display" style={{ fontSize: 32, fontWeight: 800, color: '#EAEAEA', lineHeight: 1.05, margin: '4px 0 2px' }}>
                    {displayCounts[idx] ?? stat.value}
                  </div>
                  <div className="font-mono-tech" style={{ fontSize: 10, color: '#FF2638' }}>
                    {stat.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Personal Intro & Education Timeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div
              className="about-reveal cyber-panel"
              style={{ padding: 'clamp(22px, 3.5vw, 34px)', borderLeft: '3px solid #FF2638' }}
            >
              <div
                className="font-mono-tech"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 11,
                  letterSpacing: '0.18em',
                  color: '#FF2638',
                  marginBottom: 16,
                }}
              >
                <Cpu size={14} /> PROFILE TRANSMISSION
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {OWNER_PROFILE.aboutParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    style={{
                      margin: 0,
                      fontSize: idx === 2 ? 'clamp(17px, 1.8vw, 20px)' : 'clamp(15px, 1.4vw, 16.5px)',
                      lineHeight: 1.72,
                      fontWeight: idx === 2 ? 600 : 400,
                      color: idx === 2 ? '#EAEAEA' : '#B8B8B8',
                    }}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Education Timeline Block */}
            <div
              className="about-reveal cyber-panel cyber-brackets"
              style={{ padding: 'clamp(22px, 3.5vw, 34px)' }}
            >
              <div
                className="font-mono-tech"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                  fontSize: 11,
                  letterSpacing: '0.18em',
                  color: '#FF2638',
                  marginBottom: 18,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <GraduationCap size={15} /> ACADEMIC RECORD
                </span>
                <span
                  style={{
                    padding: '4px 10px',
                    background: 'rgba(255, 38, 56, 0.14)',
                    border: '1px solid rgba(255, 38, 56, 0.45)',
                  }}
                >
                  EXPECTED GRADUATION: {EDUCATION_DATA.expectedGraduation}
                </span>
              </div>

              <h3
                className="font-grotesk"
                style={{ margin: '0 0 8px 0', fontSize: 'clamp(20px, 2.3vw, 26px)', fontWeight: 700, color: '#EAEAEA' }}
              >
                {EDUCATION_DATA.degree}
              </h3>

              <div
                style={{
                  position: 'relative',
                  paddingLeft: 20,
                  marginTop: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  borderLeft: '1px solid rgba(255, 38, 56, 0.45)',
                  color: '#858585',
                  fontSize: 14,
                  lineHeight: 1.55,
                }}
              >
                <div style={{ position: 'relative' }}>
                  <span aria-hidden="true" style={{ position: 'absolute', left: -24, top: 6, width: 7, height: 7, background: '#FF2638' }} />
                  <div style={{ color: '#EAEAEA', fontWeight: 600 }}>{EDUCATION_DATA.college}</div>
                  <div className="font-mono-tech" style={{ fontSize: 10.5, color: '#858585' }}>INSTITUTION // BTech IT</div>
                </div>
                <div style={{ position: 'relative' }}>
                  <span aria-hidden="true" style={{ position: 'absolute', left: -24, top: 6, width: 7, height: 7, background: '#1B1B1B', border: '1px solid #FF2638' }} />
                  <div style={{ color: '#EAEAEA' }}>{EDUCATION_DATA.university}</div>
                  <div className="font-mono-tech" style={{ fontSize: 10.5, color: '#858585' }}>AFFILIATION // KTU</div>
                </div>
                <div style={{ position: 'relative' }}>
                  <span aria-hidden="true" style={{ position: 'absolute', left: -24, top: 6, width: 7, height: 7, background: '#1B1B1B', border: '1px solid #FF2638' }} />
                  <div style={{ color: '#FF2638', fontWeight: 600 }}>Expected Graduation: {EDUCATION_DATA.expectedGraduation}</div>
                  <div className="font-mono-tech" style={{ fontSize: 10.5, color: '#858585' }}>CURRENT STATUS // ACTIVE</div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 22,
                  paddingTop: 18,
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <a
                  href={CONTACT_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brutal-outline"
                  onMouseEnter={() => soundEngine.playHover()}
                >
                  <span>GITHUB // MILAN41SY</span>
                  <ArrowUpRight size={14} color="#FF2638" />
                </a>
                <a
                  href={CONTACT_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brutal-outline"
                  onMouseEnter={() => soundEngine.playHover()}
                >
                  <span>LINKEDIN PROFILE</span>
                  <ArrowUpRight size={14} color="#FF2638" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
