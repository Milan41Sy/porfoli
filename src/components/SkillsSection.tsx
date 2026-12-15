import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Edit3, RotateCcw, Sliders } from 'lucide-react';
import * as THREE from 'three';
import {
  SKILL_CATEGORIES,
  SKILLS_DATA,
  SkillCategory,
  SkillItem,
} from '../data/portfolio';
import { soundEngine } from '../audio/soundEngine';
import { WebGLStage } from './WebGLStage';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'milan_skill_proficiencies_v1';
const PRESET_LEVELS = ['EXPLORING', 'PRACTICING', 'BUILDING', 'CORE TOOL'];

const SkillChip3D: React.FC<{ category: SkillCategory }> = ({ category }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.7;
      meshRef.current.rotation.x = Math.sin(t * 0.6) * 0.35;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.5;
    }
  });

  const wireColor = category === 'Cloud & DevOps' ? '#EAEAEA' : '#FF2638';

  return (
    <group>
      <mesh ref={meshRef}>
        {category === 'Programming' && <boxGeometry args={[1.3, 1.3, 1.3]} />}
        {category === 'Web Development' && <octahedronGeometry args={[1.05, 0]} />}
        {category === 'Cloud & DevOps' && <torusKnotGeometry args={[0.72, 0.22, 64, 12]} />}
        {category === 'Machine Learning' && <icosahedronGeometry args={[1.05, 0]} />}
        <meshStandardMaterial color="#181818" metalness={0.9} roughness={0.2} flatShading />
      </mesh>
      <mesh scale={1.18}>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshBasicMaterial color={wireColor} wireframe transparent opacity={0.42} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.65, 0.02, 12, 64]} />
        <meshStandardMaterial color="#FF2638" emissive="#FF2638" emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
};

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS_DATA[1].id);
  const [customLevels, setCustomLevels] = useState<Record<string, string>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [editing, setEditing] = useState(false);
  const [draftValue, setDraftValue] = useState('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills-reveal',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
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

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return SKILLS_DATA;
    return SKILLS_DATA.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const activeSkill: SkillItem = useMemo(
    () => SKILLS_DATA.find((s) => s.id === selectedSkillId) ?? filteredSkills[0] ?? SKILLS_DATA[0],
    [filteredSkills, selectedSkillId]
  );

  const saveProficiency = (skillId: string, level: string) => {
    const clean = level.trim();
    const next = { ...customLevels };
    if (!clean) {
      delete next[skillId];
    } else {
      next[skillId] = clean.toUpperCase();
    }
    setCustomLevels(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
    setEditing(false);
    soundEngine.playClick();
  };

  const handleSelectSkill = (skill: SkillItem) => {
    soundEngine.playClick();
    setSelectedSkillId(skill.id);
    setEditing(false);
    setDraftValue(customLevels[skill.id] ?? '');
  };

  const currentLevel = customLevels[activeSkill.id];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section-shell industrial-grid"
      style={{ background: '#070707' }}
    >
      <div className="container-max">
        <div
          className="skills-reveal"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 34,
          }}
        >
          <div>
            <div className="section-kicker">02 // MY TOOLKIT</div>
            <h2 className="section-heading">TOOLS OF CREATION.</h2>
          </div>

          <div className="font-mono-tech" style={{ fontSize: 11, color: '#858585', maxWidth: 360, lineHeight: 1.6 }}>
            HOVER OR CLICK ANY HARDWARE MODULE TO INSPECT PRACTICAL EXPERIENCE AND CUSTOMIZE ITS PROFICIENCY TAG.
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="skills-reveal"
          role="tablist"
          aria-label="Filter technical skills by category"
          style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}
        >
          {SKILL_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            const count =
              cat === 'All'
                ? SKILLS_DATA.length
                : SKILLS_DATA.filter((s) => s.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  soundEngine.playClick();
                  setActiveCategory(cat);
                  const first = cat === 'All' ? SKILLS_DATA[0] : SKILLS_DATA.find((s) => s.category === cat);
                  if (first) setSelectedSkillId(first.id);
                }}
                onMouseEnter={() => soundEngine.playHover()}
                className="font-mono-tech"
                style={{
                  padding: '9px 14px',
                  fontSize: 11,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  background: active ? '#FF2638' : '#111111',
                  color: active ? '#050505' : '#EAEAEA',
                  border: `1px solid ${active ? '#FF2638' : 'rgba(255,255,255,0.12)'}`,
                  fontWeight: active ? 700 : 500,
                  transition: 'all 0.2s ease',
                }}
              >
                {cat} [{String(count).padStart(2, '0')}]
              </button>
            );
          })}
        </div>

        {/* Interactive Split: Metallic Chip Matrix + Active 3D Inspector */}
        <div className="playground-grid">
          {/* Interactive Skill Chips */}
          <div
            className="skills-reveal"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
              gap: 12,
              alignContent: 'start',
            }}
          >
            {filteredSkills.map((skill) => {
              const isSelected = activeSkill.id === skill.id;
              const level = customLevels[skill.id];

              return (
                <button
                  key={skill.id}
                  type="button"
                  data-cursor-label="INSPECT"
                  onClick={() => handleSelectSkill(skill)}
                  onMouseEnter={() => {
                    soundEngine.playHover();
                    setSelectedSkillId(skill.id);
                  }}
                  className="hover-distort chamfer-box"
                  style={{
                    position: 'relative',
                    textAlign: 'left',
                    padding: '16px 16px 14px',
                    background: isSelected
                      ? 'linear-gradient(145deg, rgba(255,38,56,0.18), rgba(17,17,17,0.96))'
                      : 'linear-gradient(145deg, #161616, #0C0C0C)',
                    border: `1px solid ${isSelected ? '#FF2638' : 'rgba(255,255,255,0.09)'}`,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 14,
                    minHeight: 118,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <span className="font-mono-tech" style={{ fontSize: 10, color: isSelected ? '#FF2638' : '#858585', letterSpacing: '0.14em' }}>
                      {skill.code}
                    </span>
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        background: isSelected ? '#FF2638' : 'rgba(255,255,255,0.2)',
                        boxShadow: isSelected ? '0 0 10px #FF2638' : 'none',
                      }}
                    />
                  </div>

                  <div>
                    <div
                      className="font-grotesk"
                      style={{
                        fontSize: 17,
                        fontWeight: 700,
                        color: '#EAEAEA',
                        marginBottom: 4,
                      }}
                    >
                      {skill.name}
                    </div>
                    <div className="font-mono-tech" style={{ fontSize: 9.5, color: '#858585', textTransform: 'uppercase' }}>
                      {level ? level : skill.category}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Skill Detail & Editable Proficiency Panel */}
          <div
            className="skills-reveal cyber-panel cyber-brackets"
            style={{
              padding: 'clamp(20px, 3vw, 28px)',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              background: '#0E0E0E',
            }}
          >
            {/* 3D Node Viewport */}
            <div
              style={{
                height: 175,
                background: 'radial-gradient(circle, rgba(255,38,56,0.14) 0%, #050505 74%)',
                border: '1px solid rgba(255,255,255,0.08)',
                position: 'relative',
              }}
            >
              <WebGLStage
                cameraPosition={[0, 0, 4.3]}
                fov={44}
                dpr={[1, 1.5]}
                fallbackLabel={`TECH CORE // ${activeSkill.code}`}
              >
                <ambientLight intensity={0.45} />
                <directionalLight position={[3, 4, 4]} intensity={1.7} color="#ffffff" />
                <pointLight position={[-3, -2, 3]} intensity={2.6} color="#FF2638" />
                <SkillChip3D category={activeSkill.category} />
              </WebGLStage>
              <div
                className="font-mono-tech"
                style={{
                  position: 'absolute',
                  top: 10,
                  left: 12,
                  fontSize: 10,
                  color: '#FF2638',
                  letterSpacing: '0.16em',
                }}
              >
                ACTIVE NODE // {activeSkill.code}
              </div>
            </div>

            <div>
              <div className="font-mono-tech" style={{ fontSize: 10.5, color: '#FF2638', letterSpacing: '0.16em', marginBottom: 6 }}>
                {activeSkill.category.toUpperCase()}
              </div>
              <h3 className="font-display" style={{ fontSize: 40, margin: '0 0 8px 0', color: '#EAEAEA', lineHeight: 0.95 }}>
                {activeSkill.name}
              </h3>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: '#B4B4B4' }}>
                {activeSkill.description}
              </p>
            </div>

            <div
              style={{
                padding: '12px 14px',
                background: '#060606',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div className="font-mono-tech" style={{ fontSize: 10, color: '#858585', letterSpacing: '0.14em', marginBottom: 6 }}>
                PRACTICAL EXPERIENCE
              </div>
              <div style={{ fontSize: 13.5, lineHeight: 1.55, color: '#EAEAEA' }}>
                {activeSkill.experience}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                {activeSkill.relatedProjects.map((proj) => (
                  <span
                    key={proj}
                    className="font-mono-tech"
                    style={{
                      fontSize: 10,
                      padding: '4px 8px',
                      background: '#111111',
                      border: '1px solid rgba(255, 38, 56, 0.35)',
                      color: '#EAEAEA',
                    }}
                  >
                    {proj}
                  </span>
                ))}
              </div>
            </div>

            {/* Editable Proficiency Level (Zero invented ratings) */}
            <div
              style={{
                padding: '14px',
                background: '#060606',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="font-mono-tech" style={{ fontSize: 10, color: '#858585', letterSpacing: '0.14em', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Sliders size={12} color="#FF2638" /> PROFICIENCY LEVEL (EDITABLE)
                </span>
                {currentLevel && !editing && (
                  <button
                    type="button"
                    onClick={() => saveProficiency(activeSkill.id, '')}
                    className="font-mono-tech"
                    title="Clear custom level"
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#858585',
                      fontSize: 10,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <RotateCcw size={11} /> RESET
                  </button>
                )}
              </div>

              {!editing ? (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span className="font-mono-tech" style={{ fontSize: 12, color: currentLevel ? '#FF2638' : '#EAEAEA' }}>
                    {currentLevel ? currentLevel : 'UNASSIGNED — CLICK EDIT TO SET'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setDraftValue(currentLevel ?? '');
                      setEditing(true);
                    }}
                    className="btn-brutal-outline"
                    style={{ padding: '6px 12px', fontSize: 10 }}
                  >
                    <Edit3 size={11} />
                    <span>EDIT</span>
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {PRESET_LEVELS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => saveProficiency(activeSkill.id, preset)}
                        className="font-mono-tech"
                        style={{
                          padding: '5px 8px',
                          fontSize: 10,
                          background: '#141414',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#EAEAEA',
                          cursor: 'pointer',
                        }}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="text"
                      value={draftValue}
                      onChange={(e) => setDraftValue(e.target.value)}
                      placeholder="Custom level (e.g. Hands-on)"
                      aria-label="Custom proficiency label"
                      className="font-mono-tech"
                      style={{
                        flex: 1,
                        padding: '8px 10px',
                        background: '#111111',
                        border: '1px solid rgba(255,255,255,0.15)',
                        color: '#EAEAEA',
                        fontSize: 11.5,
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => saveProficiency(activeSkill.id, draftValue)}
                      className="btn-brutal"
                      style={{ padding: '8px 12px', fontSize: 10 }}
                    >
                      <Check size={12} /> SAVE
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
