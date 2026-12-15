import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { KeyRound, Terminal as TerminalIcon, Zap } from 'lucide-react';
import * as THREE from 'three';
import {
  CONTACT_DATA,
  EDUCATION_DATA,
  OWNER_PROFILE,
  PROJECTS_DATA,
  SKILLS_DATA,
} from '../data/portfolio';
import { soundEngine } from '../audio/soundEngine';
import { WebGLStage } from './WebGLStage';

interface PlaygroundSectionProps {
  glitchMode: boolean;
  onToggleGlitch: () => void;
}

interface TerminalLine {
  type: 'cmd' | 'out' | 'accent';
  text: string;
}

type ShapeMode = 'hypercube' | 'torus' | 'octahedron';

const InteractiveLabMesh: React.FC<{
  shape: ShapeMode;
  boosted: boolean;
  switches: boolean[];
}> = ({ shape, boosted, switches }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  const activeCount = switches.filter(Boolean).length;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const speed = (boosted ? 1.85 : 0.65) + activeCount * 0.28;
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.55 * speed;
      meshRef.current.rotation.y = t * 0.85 * speed;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = -t * 0.35 * speed;
      wireRef.current.rotation.z = t * 0.5 * speed;
    }
  });

  const color = switches[1] ? '#EAEAEA' : '#FF2638';

  return (
    <group>
      <mesh ref={meshRef}>
        {shape === 'hypercube' && <boxGeometry args={[1.35, 1.35, 1.35]} />}
        {shape === 'torus' && <torusKnotGeometry args={[0.78, 0.24, 72, 14]} />}
        {shape === 'octahedron' && <octahedronGeometry args={[1.15, 0]} />}
        <meshStandardMaterial
          color="#161616"
          metalness={0.92}
          roughness={0.18}
          wireframe={switches[0]}
        />
      </mesh>
      <mesh ref={wireRef} scale={1.38}>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={boosted ? 0.72 : 0.36} />
      </mesh>
      {(boosted || switches[2]) && (
        <Sparkles count={36} scale={4.6} size={2.3} speed={0.8} color="#FF2638" />
      )}
    </group>
  );
};

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'contact', 'github', 'clear'];

export const PlaygroundSection: React.FC<PlaygroundSectionProps> = ({
  glitchMode,
  onToggleGlitch,
}) => {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'accent', text: `${OWNER_PROFILE.brand} INTERACTIVE SHELL v2.0 — TYPE "help" TO BEGIN.` },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const [shape, setShape] = useState<ShapeMode>('hypercube');
  const [boosted, setBoosted] = useState(false);
  const [switches, setSwitches] = useState([false, false, true]);
  const [eggClicks, setEggClicks] = useState(0);
  const [eggUnlocked, setEggUnlocked] = useState(false);
  const eggClicksRef = useRef(0);

  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [lines]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    soundEngine.playClick();
    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    const next: TerminalLine[] = [{ type: 'cmd', text: `milan@system:~$ ${cmd}` }];

    switch (cmd) {
      case 'help':
        next.push(
          { type: 'out', text: 'AVAILABLE COMMANDS:' },
          { type: 'accent', text: '  about      -> Profile & BTech IT education' },
          { type: 'accent', text: '  skills     -> 12 indexed technologies' },
          { type: 'accent', text: '  projects   -> Selected experiments 01-03' },
          { type: 'accent', text: '  contact    -> Email, LinkedIn, GitHub & location' },
          { type: 'accent', text: '  github     -> GitHub repositories & profile URL' },
          { type: 'accent', text: '  linkedin   -> LinkedIn profile URL' },
          { type: 'accent', text: '  glitch     -> Toggle red glitch mode' },
          { type: 'accent', text: '  clear      -> Clear terminal output' }
        );
        break;

      case 'about':
        next.push(
          { type: 'accent', text: `${OWNER_PROFILE.name} — ${OWNER_PROFILE.identity}` },
          { type: 'out', text: `${EDUCATION_DATA.degree}` },
          { type: 'out', text: `${EDUCATION_DATA.college} (${EDUCATION_DATA.university})` },
          { type: 'out', text: `Expected Graduation: ${EDUCATION_DATA.expectedGraduation} | Location: ${OWNER_PROFILE.location}` },
          { type: 'out', text: OWNER_PROFILE.aboutParagraphs[2] }
        );
        break;

      case 'skills':
        next.push(
          { type: 'accent', text: 'INDEXED TOOLKIT (12):' },
          {
            type: 'out',
            text: SKILLS_DATA.map((s) => s.name).join(' · '),
          }
        );
        break;

      case 'projects':
        PROJECTS_DATA.forEach((p) => {
          next.push({
            type: 'accent',
            text: `${p.number}: ${p.title} [${p.technologies.join(', ')}]`,
          });
          next.push({ type: 'out', text: `  ${p.description}` });
        });
        break;

      case 'contact':
        next.push(
          { type: 'accent', text: `EMAIL:    ${CONTACT_DATA.email}` },
          { type: 'accent', text: `GITHUB:   ${CONTACT_DATA.githubUrl}` },
          { type: 'accent', text: `LINKEDIN: ${CONTACT_DATA.linkedinUrl}` },
          { type: 'out', text: `LOCATION: ${CONTACT_DATA.location}` }
        );
        break;

      case 'github':
        next.push(
          { type: 'accent', text: `PROFILE: ${CONTACT_DATA.githubUrl}` },
          { type: 'out', text: 'VERIFIED REPO: https://github.com/Milan41Sy/python--todo--docker' }
        );
        break;

      case 'linkedin':
        next.push({ type: 'accent', text: `LINKEDIN: ${CONTACT_DATA.linkedinUrl}` });
        break;

      case 'glitch':
        onToggleGlitch();
        next.push({
          type: 'accent',
          text: `GLITCH INTERFACE ${glitchMode ? 'DEACTIVATED' : 'ENGAGED'}.`,
        });
        break;

      case 'whoami':
      case 'sudo create':
        soundEngine.playSecret();
        setEggUnlocked(true);
        next.push({
          type: 'accent',
          text: 'OVERRIDE ACCEPTED: "NOT BUILT TO FOLLOW. BUILT TO CREATE." — MILAN SUNNY',
        });
        break;

      default:
        soundEngine.playGlitch();
        next.push({
          type: 'out',
          text: `UNKNOWN COMMAND "${cmd}". TYPE "help" FOR VALID COMMANDS.`,
        });
    }

    setLines((prev) => [...prev, ...next]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      const partial = input.trim().toLowerCase();
      if (partial) {
        const allCmds = ['help', 'about', 'skills', 'projects', 'contact', 'github', 'linkedin', 'glitch', 'whoami', 'clear'];
        const match = allCmds.find((c) => c.startsWith(partial));
        if (match) {
          e.preventDefault();
          soundEngine.playKeyTick();
          setInput(match);
        }
      }
      return;
    }
    if (e.key === 'ArrowUp' && history.length > 0) {
      e.preventDefault();
      const nextIdx = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = historyIdx - 1;
      if (nextIdx < 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  const handleEggPing = () => {
    if (eggUnlocked || eggClicksRef.current >= 5) {
      soundEngine.playClick();
      return;
    }
    const nextCount = eggClicksRef.current + 1;
    eggClicksRef.current = nextCount;
    setEggClicks(nextCount);
    if (nextCount >= 5) {
      soundEngine.playSecret();
      setEggUnlocked(true);
      setLines((prev) => [
        ...prev,
        {
          type: 'accent',
          text: 'SECRET NODE UNLOCKED: "The best way to learn technology is to build something with it."',
        },
      ]);
    } else {
      soundEngine.playClick();
    }
  };

  return (
    <section id="playground" className="section-shell" style={{ background: '#050505' }}>
      <div className="container-max">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 18,
            marginBottom: 38,
          }}
        >
          <div>
            <div className="section-kicker">05 // INTERACTIVE DIGITAL LAB</div>
            <h2 className="section-heading">DIGITAL PLAYGROUND.</h2>
          </div>

          <button
            type="button"
            onClick={onToggleGlitch}
            className={glitchMode ? 'btn-brutal' : 'btn-brutal-outline'}
          >
            <Zap size={14} />
            <span>GLITCH MODE: {glitchMode ? 'ACTIVE' : 'OFF'}</span>
          </button>
        </div>

        <div className="playground-grid">
          {/* Interactive Terminal */}
          <div
            className="cyber-panel cyber-brackets"
            style={{
              padding: 'clamp(18px, 3vw, 26px)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              background: '#0A0A0A',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span className="font-mono-tech" style={{ fontSize: 11, color: '#FF2638', letterSpacing: '0.16em', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <TerminalIcon size={14} /> TERMINAL MODE
              </span>
              <span className="font-mono-tech" style={{ fontSize: 10, color: '#858585' }}>
                milan@system:~
              </span>
            </div>

            {/* Quick Command Chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="font-mono-tech"
                  style={{
                    padding: '4px 9px',
                    fontSize: 10,
                    background: '#131313',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#EAEAEA',
                    cursor: 'pointer',
                  }}
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Output Buffer */}
            <div
              ref={logRef}
              className="font-mono-tech"
              style={{
                height: 255,
                overflowY: 'auto',
                padding: '12px 14px',
                background: '#040404',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                fontSize: 12,
                lineHeight: 1.55,
              }}
            >
              {lines.map((line, i) => (
                <div
                  key={i}
                  style={{
                    color:
                      line.type === 'accent'
                        ? '#FF2638'
                        : line.type === 'cmd'
                          ? '#EAEAEA'
                          : '#9D9D9D',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {line.text}
                </div>
              ))}
            </div>

            {/* Prompt Form */}
            <form
              onSubmit={handleSubmit}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 12px',
                background: '#050505',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <span className="font-mono-tech" style={{ fontSize: 12, color: '#FF2638' }}>
                &gt;
              </span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type help, about, skills, projects, contact, github..."
                aria-label="Interactive terminal input"
                className="font-mono-tech"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#EAEAEA',
                  fontSize: 12,
                }}
              />
              <button type="submit" className="btn-brutal" style={{ padding: '7px 14px', fontSize: 10 }}>
                EXEC
              </button>
            </form>
          </div>

          {/* 3D Interactive Objects, Hardware Switches & Secret Node */}
          <div
            className="cyber-panel cyber-brackets"
            style={{
              padding: 'clamp(18px, 3vw, 26px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 14,
              background: '#0A0A0A',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <span className="font-mono-tech" style={{ fontSize: 11, color: '#FF2638', letterSpacing: '0.16em' }}>
                3D OBJECT SANDBOX
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                {(['hypercube', 'torus', 'octahedron'] as ShapeMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setShape(mode);
                    }}
                    className="font-mono-tech"
                    style={{
                      padding: '4px 8px',
                      fontSize: 9.5,
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      background: shape === mode ? '#FF2638' : '#121212',
                      color: shape === mode ? '#050505' : '#858585',
                      border: '1px solid rgba(255,255,255,0.1)',
                      fontWeight: 700,
                    }}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div
              data-cursor="interactive"
              data-cursor-label="BOOST"
              onClick={() => {
                soundEngine.playPulse();
                setBoosted((b) => !b);
              }}
              role="button"
              tabIndex={0}
              aria-label="Click 3D sandbox artifact to toggle overdrive"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setBoosted((b) => !b);
                }
              }}
              style={{
                height: 195,
                background: 'radial-gradient(circle, rgba(255,38,56,0.14) 0%, #050505 72%)',
                border: '1px solid rgba(255,255,255,0.08)',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              <WebGLStage
                cameraPosition={[0, 0, 4.3]}
                fov={44}
                dpr={[1, 1.5]}
                fallbackLabel={`3D SANDBOX // ${shape.toUpperCase()}`}
              >
                <ambientLight intensity={0.45} />
                <directionalLight position={[3, 3, 4]} intensity={1.7} color="#ffffff" />
                <pointLight position={[-3, -2, 3]} intensity={2.6} color="#FF2638" />
                <InteractiveLabMesh shape={shape} boosted={boosted} switches={switches} />
              </WebGLStage>
              <span
                className="font-mono-tech"
                style={{
                  position: 'absolute',
                  bottom: 8,
                  right: 10,
                  fontSize: 9.5,
                  color: boosted ? '#FF2638' : '#858585',
                }}
              >
                {boosted ? 'OVERDRIVE ACTIVE' : 'CLICK MESH TO BOOST'}
              </span>
            </div>

            {/* Digital Switches */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
              {['WIREFRAME', 'SPECTRUM', 'PARTICLES'].map((label, idx) => {
                const on = switches[idx];
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSwitches((prev) => prev.map((v, i) => (i === idx ? !v : v)));
                    }}
                    className="font-mono-tech"
                    style={{
                      padding: '9px 6px',
                      fontSize: 10,
                      cursor: 'pointer',
                      background: on ? 'rgba(255, 38, 56, 0.16)' : '#050505',
                      border: `1px solid ${on ? '#FF2638' : 'rgba(255,255,255,0.1)'}`,
                      color: on ? '#FF2638' : '#858585',
                    }}
                  >
                    {label}: {on ? 'ON' : 'OFF'}
                  </button>
                );
              })}
            </div>

            {/* Secret Easter Egg Trigger */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                background: '#050505',
                border: `1px solid ${eggUnlocked ? '#FF2638' : 'rgba(255,255,255,0.08)'}`,
              }}
            >
              <span className="font-mono-tech" style={{ fontSize: 10.5, color: eggUnlocked ? '#FF2638' : '#858585', lineHeight: 1.4 }}>
                {eggUnlocked
                  ? 'TRANSMISSION: "Keep shipping. Every experiment compounds."'
                  : `ENCRYPTED NODE [${eggClicks}/5 PINGS]`}
              </span>
              <button
                type="button"
                onClick={handleEggPing}
                className="btn-brutal-outline"
                style={{ padding: '6px 11px', fontSize: 10, whiteSpace: 'nowrap' }}
              >
                <KeyRound size={11} /> PING
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
