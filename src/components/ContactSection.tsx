import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { ArrowUpRight, Copy, Mail, MapPin, Send } from 'lucide-react';
import * as THREE from 'three';
import { CONTACT_DATA, OWNER_PROFILE } from '../data/portfolio';
import { soundEngine } from '../audio/soundEngine';
import { WebGLStage } from './WebGLStage';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

const CrimsonPortalMesh: React.FC<{ hovered: boolean }> = ({ hovered }) => {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const boost = hovered ? 1.85 : 1;
    if (ring1.current) {
      ring1.current.rotation.z = t * 0.65 * boost;
      ring1.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }
    if (ring2.current) {
      ring2.current.rotation.z = -t * 0.48 * boost;
      ring2.current.rotation.y = Math.cos(t * 0.5) * 0.35;
    }
    if (ring3.current) {
      ring3.current.rotation.x = t * 0.38 * boost;
      ring3.current.rotation.y = -t * 0.32 * boost;
    }
    if (core.current) {
      const s = (hovered ? 1.12 : 1) + Math.sin(t * (hovered ? 4.2 : 2.4)) * 0.08;
      core.current.scale.setScalar(s);
    }
  });

  return (
    <group>
      <pointLight position={[0, 0, 1]} intensity={4} color="#FF2638" distance={7} />
      <mesh ref={core}>
        <sphereGeometry args={[0.56, 32, 32]} />
        <meshStandardMaterial color="#050505" emissive="#FF2638" emissiveIntensity={1.25} roughness={0.2} />
      </mesh>
      <mesh ref={ring1}>
        <torusGeometry args={[1.3, 0.045, 16, 96]} />
        <meshStandardMaterial color="#FF2638" emissive="#FF2638" emissiveIntensity={1.9} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[1.72, 0.025, 16, 96]} />
        <meshStandardMaterial color="#EAEAEA" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh ref={ring3}>
        <torusGeometry args={[2.1, 0.018, 16, 96]} />
        <meshStandardMaterial color="#FF2638" emissive="#FF2638" emissiveIntensity={1.2} />
      </mesh>
      <Sparkles count={45} scale={5.2} size={2.2} speed={0.45} color="#FF2638" />
    </group>
  );
};

export const ContactSection: React.FC<ContactSectionProps> = ({ onNotify }) => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [portalHovered, setPortalHovered] = useState(false);

  const handleCopyEmail = () => {
    soundEngine.playClick();
    void navigator.clipboard?.writeText(CONTACT_DATA.email);
    onNotify(`COPIED: ${CONTACT_DATA.email}`);
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playBoot();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\n${message}`
    );
    window.location.href = `mailto:${CONTACT_DATA.email}?subject=${subject}&body=${body}`;
    onNotify('OPENING MAIL CLIENT...');
  };

  return (
    <section
      id="contact"
      className="section-shell industrial-grid"
      style={{
        background: 'radial-gradient(circle at 75% 45%, rgba(255,38,56,0.12) 0%, #050505 62%)',
        paddingBottom: 48,
      }}
    >
      <div className="container-max">
        <div style={{ marginBottom: 40 }}>
          <div className="section-kicker">06 // CONNECT TO THE HUMAN</div>
          <h2 className="section-heading">LET&apos;S BUILD SOMETHING.</h2>
        </div>

        <div className="contact-grid">
          {/* Left: Direct Human Transmission & Actions */}
          <div
            className="cyber-panel cyber-brackets"
            style={{
              padding: 'clamp(22px, 3.5vw, 36px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div>
              <div
                className="font-display"
                style={{
                  fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)',
                  lineHeight: 0.94,
                  fontWeight: 800,
                  color: '#EAEAEA',
                  marginBottom: 14,
                }}
              >
                GOT AN IDEA?
                <br />
                <span style={{ color: '#FF2638' }}>LET&apos;S MAKE IT REAL.</span>
              </div>

              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: '#9D9D9D', maxWidth: 480 }}>
                Reach out to collaborate on software builds, cloud &amp; DevOps automation, machine learning experiments, or creative web systems.
              </p>
            </div>

            {/* Verified Contact Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                  padding: '12px 14px',
                  background: '#080808',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div>
                  <div className="font-mono-tech" style={{ fontSize: 9.5, color: '#858585', letterSpacing: '0.14em' }}>
                    DIRECT EMAIL
                  </div>
                  <div className="font-mono-tech" style={{ fontSize: 13, color: '#EAEAEA', marginTop: 2 }}>
                    {CONTACT_DATA.email}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-brutal-outline"
                  style={{ padding: '7px 11px', fontSize: 10 }}
                >
                  <Copy size={12} /> COPY
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 14px',
                  background: '#080808',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span className="font-mono-tech" style={{ fontSize: 11, color: '#858585', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                  <MapPin size={13} color="#FF2638" /> LOCATION
                </span>
                <span className="font-mono-tech" style={{ fontSize: 12, color: '#EAEAEA' }}>
                  {CONTACT_DATA.location}
                </span>
              </div>
            </div>

            {/* Required Functional Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={CONTACT_DATA.mailto}
                className="btn-brutal"
                onMouseEnter={() => soundEngine.playHover()}
                onClick={() => soundEngine.playClick()}
              >
                <Mail size={14} />
                <span>[ SEND EMAIL ]</span>
              </a>

              <a
                href={CONTACT_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal-outline"
                onMouseEnter={() => soundEngine.playHover()}
                onClick={() => soundEngine.playClick()}
              >
                <span>[ GITHUB ]</span>
                <ArrowUpRight size={14} color="#FF2638" />
              </a>

              <a
                href={CONTACT_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal-outline"
                onMouseEnter={() => soundEngine.playHover()}
                onClick={() => soundEngine.playClick()}
              >
                <span>[ LINKEDIN ]</span>
                <ArrowUpRight size={14} color="#FF2638" />
              </a>
            </div>
          </div>

          {/* Right: Glowing Red 3D Portal + Quick Mail Composer */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              data-cursor="interactive"
              data-cursor-label="PORTAL"
              onMouseEnter={() => setPortalHovered(true)}
              onMouseLeave={() => setPortalHovered(false)}
              className="cyber-panel cyber-brackets"
              style={{
                height: 235,
                position: 'relative',
                background: 'radial-gradient(circle at 50% 50%, rgba(255,38,56,0.2) 0%, #070707 72%)',
                overflow: 'hidden',
              }}
            >
              <WebGLStage
                cameraPosition={[0, 0, 5.2]}
                fov={44}
                dpr={[1, 1.6]}
                fallbackLabel="CRIMSON PORTAL // SIGNAL READY"
              >
                <ambientLight intensity={0.4} />
                <directionalLight position={[3, 3, 4]} intensity={1.6} color="#ffffff" />
                <CrimsonPortalMesh hovered={portalHovered} />
              </WebGLStage>
              <div
                className="font-mono-tech"
                style={{
                  position: 'absolute',
                  bottom: 12,
                  left: 14,
                  right: 14,
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 10,
                  color: '#858585',
                }}
              >
                <span>CRIMSON PORTAL // OPEN CHANNEL</span>
                <span style={{ color: '#FF2638' }}>SIGNAL READY</span>
              </div>
            </div>

            <form
              onSubmit={handleComposeMail}
              className="cyber-panel"
              style={{ padding: 'clamp(18px, 3vw, 24px)', display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <div className="font-mono-tech" style={{ fontSize: 10.5, color: '#FF2638', letterSpacing: '0.16em' }}>
                TRANSMIT MESSAGE TO {OWNER_PROFILE.name.toUpperCase()}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your Name"
                  aria-label="Your Name"
                  className="font-mono-tech"
                  style={{
                    padding: '10px 12px',
                    background: '#060606',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#EAEAEA',
                    fontSize: 12,
                  }}
                />
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="Your Email"
                  aria-label="Your Email"
                  className="font-mono-tech"
                  style={{
                    padding: '10px 12px',
                    background: '#060606',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#EAEAEA',
                    fontSize: 12,
                  }}
                />
              </div>

              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your idea or project..."
                aria-label="Message"
                className="font-mono-tech"
                style={{
                  padding: '10px 12px',
                  background: '#060606',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#EAEAEA',
                  fontSize: 12,
                  resize: 'vertical',
                }}
              />

              <button type="submit" className="btn-brutal" style={{ alignSelf: 'flex-start' }}>
                <Send size={13} />
                <span>COMPOSE IN MAIL APP</span>
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer
          className="font-mono-tech"
          style={{
            marginTop: 56,
            paddingTop: 22,
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: 11,
            color: '#858585',
            letterSpacing: '0.14em',
          }}
        >
          <span>
            {OWNER_PROFILE.brand} // {OWNER_PROFILE.name.toUpperCase()} — {OWNER_PROFILE.location.toUpperCase()}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <a
              href={CONTACT_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#EAEAEA', textDecoration: 'none' }}
            >
              GITHUB ↗
            </a>
            <a
              href={CONTACT_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#EAEAEA', textDecoration: 'none' }}
            >
              LINKEDIN ↗
            </a>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#FF2638',
                font: 'inherit',
                letterSpacing: 'inherit',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              BACK TO TOP ↑
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
};
