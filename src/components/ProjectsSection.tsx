import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Container,
  Cpu,
  ExternalLink,
  Layers,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { CONTACT_DATA, PROJECTS_DATA, ProjectItem } from '../data/portfolio';
import { soundEngine } from '../audio/soundEngine';

gsap.registerPlugin(ScrollTrigger);

const OCTOPUS_REACTIONS = [
  'DO NOT TOUCH THAT SWITCH.',
  'I SAID LEAVE IT OFF.',
  'PERSISTENT HUMAN DETECTED.',
  'TENTACLE GUARDIAN PROTOCOL ENGAGED.',
  'STOP FLIPPING MY BOX.',
];

const ML_STAGES = [
  { id: 'ingest', step: '01', title: 'PANDAS INGEST', desc: 'Load tabular borrower records & inspect distributions.' },
  { id: 'prep', step: '02', title: 'PREPROCESSING', desc: 'Impute missing fields, encode categories, scale features.' },
  { id: 'train', step: '03', title: 'LOGISTIC REGRESSION', desc: 'Fit Scikit-learn binary classifier coefficients.' },
  { id: 'predict', step: '04', title: 'RISK OUTPUT', desc: 'Evaluate sigmoid probability P(default) per profile.' },
];

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedProject, setExpandedProject] = useState<ProjectItem | null>(null);

  // Project 01: Useless Guardian Octopus interactive state
  const [switchOn, setSwitchOn] = useState(false);
  const [tentacleExtending, setTentacleExtending] = useState(false);
  const [octoCount, setOctoCount] = useState(0);
  const [octoMessage, setOctoMessage] = useState('GUARDIAN STANDBY // SWITCH IS OFF');
  const [octoGaze, setOctoGaze] = useState({ x: 0, y: 0 });

  // Escape key closes expanded project modal
  useEffect(() => {
    if (!expandedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpandedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedProject]);

  // Project 02: Docker Flask To-Do App interactive state
  const [dockerTab, setDockerTab] = useState<'app' | 'arch'>('app');
  const [dockerStatus, setDockerStatus] = useState<'RUNNING' | 'RESTARTING'>('RUNNING');
  const [tasks, setTasks] = useState<string[]>([
    'FROM python:3.10-slim',
    'EXPOSE 5000 (Flask server)',
    'docker compose up --build',
  ]);
  const [newTask, setNewTask] = useState('');

  // Project 03: Loan Default Prediction interactive state
  const [mlStageIdx, setMlStageIdx] = useState(2);
  const [dtiRatio, setDtiRatio] = useState(32);
  const [creditHistoryGood, setCreditHistoryGood] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-reveal',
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
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeProject = PROJECTS_DATA[activeIndex];

  const handleFlipOctopus = () => {
    if (switchOn || tentacleExtending) return;
    soundEngine.playClick();
    setSwitchOn(true);
    setOctoMessage('INTRUSION DETECTED... DEPLOYING TENTACLE');

    window.setTimeout(() => {
      setTentacleExtending(true);
    }, 180);

    window.setTimeout(() => {
      soundEngine.playGlitch();
      setSwitchOn(false);
      setTentacleExtending(false);
      setOctoCount((prev) => {
        const next = prev + 1;
        setOctoMessage(OCTOPUS_REACTIONS[(next - 1) % OCTOPUS_REACTIONS.length]);
        return next;
      });
    }, 820);
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newTask.trim();
    if (!clean) return;
    soundEngine.playClick();
    setTasks((prev) => [...prev, clean]);
    setNewTask('');
  };

  const handleDeleteTask = (idx: number) => {
    soundEngine.playClick();
    setTasks((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleRestartContainer = () => {
    if (dockerStatus === 'RESTARTING') return;
    soundEngine.playClick();
    setDockerStatus('RESTARTING');
    window.setTimeout(() => {
      soundEngine.playBoot();
      setDockerStatus('RUNNING');
    }, 850);
  };

  // Transparent simulated logistic sigmoid calculation for educational UI demo
  const linearLogit = (dtiRatio - 45) * 0.08 + (creditHistoryGood ? -0.9 : 1.15);
  const simulatedProb = Math.round((1 / (1 + Math.exp(-linearLogit))) * 100);
  const riskTier = simulatedProb >= 62 ? 'ELEVATED RISK' : simulatedProb >= 35 ? 'MODERATE RISK' : 'LOW RISK';

  const renderInteractiveStage = (projectId: string) => {
    if (projectId === 'project-octopus') {
      return (
        <div
          style={{
            padding: 22,
            background: '#080808',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span className="font-mono-tech" style={{ fontSize: 10.5, color: '#FF2638', letterSpacing: '0.16em' }}>
              LIVE SIMULATION // USELESS BOX ENGINE
            </span>
            <span className="font-mono-tech" style={{ fontSize: 10.5, color: '#858585' }}>
              OVERRIDES: {String(octoCount).padStart(2, '0')}
            </span>
          </div>

          {/* Animated SVG Octopus & Switch Chamber */}
          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
              const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
              setOctoGaze({ x: nx * 3, y: ny * 2 });
            }}
            onMouseLeave={() => setOctoGaze({ x: 0, y: 0 })}
            style={{
              position: 'relative',
              height: 210,
              background: 'radial-gradient(circle at 50% 65%, rgba(255,38,56,0.14), #040404 74%)',
              border: '1px solid rgba(255,255,255,0.07)',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              padding: '16px 24px',
              overflow: 'hidden',
            }}
          >
            {/* Octopus Character */}
            <svg
              viewBox="0 0 180 140"
              style={{
                width: 170,
                height: 135,
                transform: switchOn ? 'translateY(-12px) scale(1.04)' : 'translateY(8px)',
                transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              aria-hidden="true"
            >
              {/* Tentacles */}
              <path
                d="M42 96 Q25 118 18 128"
                stroke="#FF2638"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M64 102 Q58 125 46 132"
                stroke="#B81827"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M90 104 Q92 126 98 134"
                stroke="#FF2638"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              {/* Reaching guardian tentacle */}
              <path
                d={tentacleExtending ? 'M112 88 Q145 55 174 82' : 'M110 96 Q128 118 138 126'}
                stroke="#FF2638"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                style={{ transition: 'all 0.22s ease' }}
              />
              {/* Head */}
              <ellipse cx="82" cy="64" rx="44" ry="40" fill="#181818" stroke="#FF2638" strokeWidth="2.5" />
              {/* Angry / Alert Eyes with cursor tracking */}
              <circle cx="67" cy="66" r="8" fill="#050505" stroke="#EAEAEA" strokeWidth="1.5" />
              <circle cx="96" cy="66" r="8" fill="#050505" stroke="#EAEAEA" strokeWidth="1.5" />
              <circle cx={(switchOn ? 70 : 67) + octoGaze.x} cy={66 + octoGaze.y} r="3.5" fill="#FF2638" />
              <circle cx={(switchOn ? 99 : 96) + octoGaze.x} cy={66 + octoGaze.y} r="3.5" fill="#FF2638" />
              {/* Brow */}
              <line
                x1="57"
                y1={switchOn ? '55' : '53'}
                x2="75"
                y2={switchOn ? '60' : '53'}
                stroke="#EAEAEA"
                strokeWidth="2.5"
              />
              <line
                x1="106"
                y1={switchOn ? '55' : '53'}
                x2="88"
                y2={switchOn ? '60' : '53'}
                stroke="#EAEAEA"
                strokeWidth="2.5"
              />
            </svg>

            {/* Mechanical Toggle Switch */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, zIndex: 2 }}>
              <div
                style={{
                  width: 68,
                  height: 36,
                  padding: 4,
                  background: '#111111',
                  border: `1px solid ${switchOn ? '#FF2638' : 'rgba(255,255,255,0.2)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: switchOn ? 'flex-end' : 'flex-start',
                  transition: 'border-color 0.2s ease',
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    background: switchOn ? '#FF2638' : '#858585',
                    boxShadow: switchOn ? '0 0 16px #FF2638' : 'none',
                  }}
                />
              </div>

              <button
                type="button"
                onClick={handleFlipOctopus}
                className={switchOn ? 'btn-brutal' : 'btn-brutal-outline'}
                style={{ padding: '8px 14px', fontSize: 10.5 }}
              >
                {switchOn ? 'GUARDIAN ACTIVE...' : 'FLIP SWITCH'}
              </button>
            </div>
          </div>

          <div
            className="font-mono-tech"
            style={{
              padding: '10px 12px',
              background: '#050505',
              borderLeft: '2px solid #FF2638',
              fontSize: 11.5,
              color: switchOn ? '#FF2638' : '#EAEAEA',
            }}
          >
            &gt; {octoMessage}
          </div>
        </div>
      );
    }

    if (projectId === 'project-docker-flask') {
      return (
        <div
          style={{
            padding: 22,
            background: '#080808',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Container size={14} color="#FF2638" />
              <span className="font-mono-tech" style={{ fontSize: 10.5, color: '#EAEAEA', letterSpacing: '0.12em' }}>
                python-todo-app // :5000
              </span>
            </div>

            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setDockerTab('app');
                }}
                className="font-mono-tech"
                style={{
                  padding: '5px 9px',
                  fontSize: 10,
                  cursor: 'pointer',
                  background: dockerTab === 'app' ? '#FF2638' : '#111111',
                  color: dockerTab === 'app' ? '#050505' : '#858585',
                  border: '1px solid rgba(255,255,255,0.12)',
                  fontWeight: 700,
                }}
              >
                TASK SIMULATOR
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setDockerTab('arch');
                }}
                className="font-mono-tech"
                style={{
                  padding: '5px 9px',
                  fontSize: 10,
                  cursor: 'pointer',
                  background: dockerTab === 'arch' ? '#FF2638' : '#111111',
                  color: dockerTab === 'arch' ? '#050505' : '#858585',
                  border: '1px solid rgba(255,255,255,0.12)',
                  fontWeight: 700,
                }}
              >
                ARCHITECTURE
              </button>
            </div>
          </div>

          {dockerTab === 'app' ? (
            <>
              <form onSubmit={handleAddTask} style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="POST /add — New container task..."
                  aria-label="New Flask todo task"
                  className="font-mono-tech"
                  style={{
                    flex: 1,
                    padding: '9px 11px',
                    background: '#050505',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#EAEAEA',
                    fontSize: 11.5,
                  }}
                />
                <button type="submit" className="btn-brutal" style={{ padding: '9px 14px', fontSize: 10.5 }}>
                  <Plus size={13} /> ADD
                </button>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 132, overflowY: 'auto' }}>
                {tasks.map((task, idx) => (
                  <div
                    key={`${task}-${idx}`}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      padding: '8px 11px',
                      background: '#0D0D0D',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    <span className="font-mono-tech" style={{ fontSize: 11.5, color: '#EAEAEA' }}>
                      <span style={{ color: '#FF2638', marginRight: 8 }}>[{idx}]</span>
                      {task}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteTask(idx)}
                      aria-label={`Delete task ${task}`}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#858585',
                        cursor: 'pointer',
                        padding: 4,
                      }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'DOCKERFILE', detail: 'FROM python:3.10-slim · pip install requirements.txt · EXPOSE 5000' },
                { label: 'FLASK ROUTES', detail: 'GET / · POST /add · GET /delete/<int:index> -> port 5000' },
                { label: 'COMPOSE', detail: 'service: todo-app · container: python-todo-app · ports: 5000:5000' },
              ].map((layer) => (
                <div
                  key={layer.label}
                  style={{
                    padding: '10px 12px',
                    background: '#050505',
                    borderLeft: '2px solid #FF2638',
                  }}
                >
                  <div className="font-mono-tech" style={{ fontSize: 10, color: '#FF2638', marginBottom: 3 }}>
                    {layer.label}
                  </div>
                  <div className="font-mono-tech" style={{ fontSize: 11, color: '#EAEAEA' }}>
                    {layer.detail}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, paddingTop: 4 }}>
            <span className="font-mono-tech" style={{ fontSize: 10.5, color: dockerStatus === 'RUNNING' ? '#FF2638' : '#858585' }}>
              CONTAINER STATE: {dockerStatus}
            </span>
            <button
              type="button"
              onClick={handleRestartContainer}
              className="btn-brutal-outline"
              style={{ padding: '6px 12px', fontSize: 10 }}
            >
              <RefreshCw size={11} /> RESTART CONTAINER
            </button>
          </div>
        </div>
      );
    }

    return (
      <div
        style={{
          padding: 22,
          background: '#080808',
          border: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span className="font-mono-tech" style={{ fontSize: 10.5, color: '#FF2638', letterSpacing: '0.14em' }}>
            ML PIPELINE // LOGISTIC REGRESSION DEMO
          </span>
          <span className="font-mono-tech" style={{ fontSize: 10, color: '#858585' }}>
            SIMULATED SIGMOID PREVIEW
          </span>
        </div>

        {/* 4-Stage Pipeline Selector */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6 }}>
          {ML_STAGES.map((stage, idx) => {
            const active = mlStageIdx === idx;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setMlStageIdx(idx);
                }}
                className="font-mono-tech"
                style={{
                  padding: '8px 6px',
                  textAlign: 'left',
                  background: active ? 'rgba(255, 38, 56, 0.16)' : '#0D0D0D',
                  border: `1px solid ${active ? '#FF2638' : 'rgba(255,255,255,0.08)'}`,
                  color: active ? '#EAEAEA' : '#858585',
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontSize: 9, color: '#FF2638' }}>{stage.step}</div>
                <div style={{ fontSize: 9.5, fontWeight: 700, marginTop: 2 }}>{stage.title}</div>
              </button>
            );
          })}
        </div>

        <div
          className="font-mono-tech"
          style={{ padding: '9px 12px', background: '#050505', borderLeft: '2px solid #FF2638', fontSize: 11, color: '#EAEAEA' }}
        >
          {ML_STAGES[mlStageIdx].desc}
        </div>

        {/* Interactive Feature Sliders */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }} className="font-mono-tech">
            <span style={{ color: '#858585' }}>DEBT-TO-INCOME RATIO: {dtiRatio}%</span>
            <span style={{ color: '#FF2638', fontWeight: 700 }}>
              {riskTier} ({simulatedProb}%)
            </span>
          </div>

          <input
            type="range"
            min={10}
            max={90}
            value={dtiRatio}
            onChange={(e) => setDtiRatio(Number(e.target.value))}
            aria-label="Simulated Debt-to-Income Ratio"
            style={{ width: '100%', accentColor: '#FF2638' }}
          />

          <div style={{ height: 8, background: '#141414', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div
              style={{
                height: '100%',
                width: `${simulatedProb}%`,
                background: '#FF2638',
                boxShadow: '0 0 14px rgba(255, 38, 56, 0.65)',
                transition: 'width 0.2s ease',
              }}
            />
          </div>

          {/* Interactive Sigmoid Curve Plot */}
          <svg
            viewBox="0 0 320 68"
            aria-label="Interactive Logistic Regression Sigmoid Curve"
            style={{
              width: '100%',
              height: 68,
              background: '#040404',
              border: '1px solid rgba(255,255,255,0.07)',
              display: 'block',
            }}
          >
            <line x1="0" y1="34" x2="320" y2="34" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
            <path
              d="M 10 60 C 90 58, 125 48, 160 34 C 195 20, 230 10, 310 8"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.6"
            />
            {(() => {
              const normX = Math.max(0, Math.min(1, (linearLogit + 4) / 8));
              const cx = 10 + normX * 300;
              const cy = 60 - (simulatedProb / 100) * 52;
              return (
                <>
                  <line x1={cx} y1={68} x2={cx} y2={cy} stroke="rgba(255,38,56,0.45)" strokeDasharray="2 2" />
                  <circle cx={cx} cy={cy} r="5" fill="#FF2638" />
                  <circle cx={cx} cy={cy} r="9" fill="none" stroke="#FF2638" strokeOpacity="0.45" />
                </>
              );
            })()}
          </svg>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setCreditHistoryGood((prev) => !prev);
            }}
            className="btn-brutal-outline"
            style={{ padding: '7px 12px', fontSize: 10, alignSelf: 'flex-start' }}
          >
            CREDIT RECORD: {creditHistoryGood ? 'VERIFIED CLEAN' : 'PAST DELINQUENCY'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" ref={sectionRef} className="section-shell" style={{ background: '#050505' }}>
      <div className="container-max">
        <div
          className="projects-reveal"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 38,
          }}
        >
          <div>
            <div className="section-kicker">03 // THINGS I HAVE BUILT</div>
            <h2 className="section-heading">SELECTED EXPERIMENTS.</h2>
          </div>

          <div className="font-mono-tech" style={{ fontSize: 11, color: '#858585', maxWidth: 370, lineHeight: 1.6 }}>
            INTERACT WITH EACH LIVE SYSTEM LAB BELOW OR EXPAND ITS ARCHITECTURE DOSSIER.
          </div>
        </div>

        {/* Dramatic Experiment Selector Tabs */}
        <div
          className="projects-reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 12,
            marginBottom: 24,
          }}
        >
          {PROJECTS_DATA.map((proj, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveIndex(idx);
                }}
                onMouseEnter={() => soundEngine.playHover()}
                style={{
                  position: 'relative',
                  padding: '18px 20px',
                  textAlign: 'left',
                  background: active
                    ? 'linear-gradient(135deg, rgba(255,38,56,0.18), rgba(17,17,17,0.96))'
                    : '#0D0D0D',
                  border: `1px solid ${active ? '#FF2638' : 'rgba(255,255,255,0.08)'}`,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  transition: 'border-color 0.2s ease, background 0.2s ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="font-mono-tech" style={{ fontSize: 10.5, color: active ? '#FF2638' : '#858585', letterSpacing: '0.16em' }}>
                    {proj.number}
                  </span>
                  <ChevronRight size={14} color={active ? '#FF2638' : '#858585'} />
                </div>
                <div className="font-display" style={{ fontSize: 28, fontWeight: 800, color: '#EAEAEA', lineHeight: 0.98 }}>
                  {proj.title}
                </div>
                <div className="font-mono-tech" style={{ fontSize: 10, color: '#858585' }}>
                  {proj.category}
                </div>
              </button>
            );
          })}
        </div>

        {/* Monumental Active Showcase Stage */}
        <article
          key={activeProject.id}
          className="projects-reveal cyber-panel cyber-brackets"
          style={{
            position: 'relative',
            padding: 'clamp(24px, 4vw, 44px)',
            background: 'radial-gradient(circle at 85% 20%, rgba(255,38,56,0.1), #0B0B0B 64%)',
            overflow: 'hidden',
          }}
        >
          {/* Giant Background Watermark Number */}
          <div
            aria-hidden="true"
            className="font-display"
            style={{
              position: 'absolute',
              top: -18,
              right: 20,
              fontSize: 'clamp(6rem, 16vw, 13rem)',
              fontWeight: 800,
              lineHeight: 0.8,
              color: 'rgba(255, 255, 255, 0.03)',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          >
            0{activeIndex + 1}
          </div>

          <div className="split-grid" style={{ position: 'relative', zIndex: 2, alignItems: 'center' }}>
            {/* Left Info & Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="font-mono-tech" style={{ fontSize: 11, color: '#FF2638', letterSpacing: '0.2em' }}>
                {activeProject.number} // {activeProject.category}
              </div>

              <h3
                className="font-display"
                style={{
                  margin: 0,
                  fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
                  lineHeight: 0.9,
                  fontWeight: 800,
                  color: '#EAEAEA',
                }}
              >
                {activeProject.title}
              </h3>

              <div className="font-grotesk" style={{ fontSize: 16, fontWeight: 600, color: '#D0D0D0' }}>
                {activeProject.tagline}
              </div>

              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: '#858585' }}>
                {activeProject.description}
              </p>

              {/* Tech Stack Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech"
                    style={{
                      fontSize: 10.5,
                      padding: '5px 10px',
                      background: '#050505',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#EAEAEA',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 6 }}>
                <button
                  type="button"
                  className="btn-brutal"
                  onMouseEnter={() => soundEngine.playHover()}
                  onClick={() => {
                    soundEngine.playClick();
                    setExpandedProject(activeProject);
                  }}
                >
                  <Layers size={14} />
                  <span>EXPLORE PROJECT</span>
                </button>

                <a
                  href={activeProject.repoUrl ?? CONTACT_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brutal-outline"
                  onMouseEnter={() => soundEngine.playHover()}
                  onClick={() => soundEngine.playClick()}
                >
                  <span>{activeProject.repoUrl ? 'VIEW REPOSITORY' : 'GITHUB PROFILE'}</span>
                  <ArrowUpRight size={14} color="#FF2638" />
                </a>

                <div style={{ display: 'inline-flex', gap: 6, marginLeft: 'auto' }}>
                  <button
                    type="button"
                    aria-label="Previous project"
                    className="btn-brutal-outline"
                    style={{ padding: '10px 12px' }}
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveIndex((i) => (i - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length);
                    }}
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    className="btn-brutal-outline"
                    style={{ padding: '10px 12px' }}
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveIndex((i) => (i + 1) % PROJECTS_DATA.length);
                    }}
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Interactive Live Preview */}
            <div>{renderInteractiveStage(activeProject.id)}</div>
          </div>
        </article>
      </div>

      {/* Expandable Project Dossier Modal */}
      {expandedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${expandedProject.title} details`}
          onClick={() => setExpandedProject(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 6200,
            background: 'rgba(5, 5, 5, 0.88)',
            backdropFilter: 'blur(10px)',
            display: 'grid',
            placeItems: 'center',
            padding: 20,
          }}
        >
          <div
            className="cyber-panel cyber-brackets"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(680px, 100%)',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: '#0E0E0E',
              padding: 'clamp(22px, 4vw, 36px)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span className="font-mono-tech" style={{ fontSize: 11, color: '#FF2638', letterSpacing: '0.18em' }}>
                {expandedProject.number} // SYSTEM BREAKDOWN
              </span>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setExpandedProject(null);
                }}
                className="btn-brutal-outline"
                style={{ padding: '6px 12px', fontSize: 10 }}
              >
                <X size={13} /> CLOSE
              </button>
            </div>

            <h3 className="font-display" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.3rem)', margin: '0 0 8px 0', color: '#EAEAEA', lineHeight: 0.94 }}>
              {expandedProject.title}
            </h3>
            <p style={{ margin: '0 0 20px 0', color: '#858585', fontSize: 15, lineHeight: 1.65 }}>
              {expandedProject.description}
            </p>

            <div className="font-mono-tech" style={{ fontSize: 10.5, color: '#FF2638', letterSpacing: '0.16em', marginBottom: 10 }}>
              TECHNICAL HIGHLIGHTS
            </div>
            <ul style={{ margin: '0 0 20px 0', paddingLeft: 18, color: '#EAEAEA', lineHeight: 1.8, fontSize: 14 }}>
              {expandedProject.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="font-mono-tech" style={{ fontSize: 10.5, color: '#FF2638', letterSpacing: '0.16em', marginBottom: 10 }}>
              STACK MODULES
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
              {expandedProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech"
                  style={{
                    fontSize: 11,
                    padding: '5px 10px',
                    background: '#050505',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#EAEAEA',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div
              className="font-mono-tech"
              style={{
                padding: '12px 14px',
                background: '#050505',
                border: '1px solid rgba(255,255,255,0.08)',
                fontSize: 11,
                color: '#858585',
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Cpu size={14} color="#FF2638" />
              <span>{expandedProject.liveDemoNote}</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a
                href={expandedProject.repoUrl ?? CONTACT_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal"
              >
                <ExternalLink size={13} />
                <span>{expandedProject.repoLabel}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
