import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BUILD_LOG_DATA } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export const JourneySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: '.timeline-container',
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.fromTo(
        '.log-entry',
        { x: -18, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="section-shell industrial-grid"
      style={{ background: '#070707' }}
    >
      <div className="container-max">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 18,
            marginBottom: 44,
          }}
        >
          <div>
            <div className="section-kicker">04 // LEARNING JOURNEY</div>
            <h2 className="section-heading">THE BUILD LOG.</h2>
          </div>

          <div className="font-mono-tech" style={{ fontSize: 11, color: '#858585', maxWidth: 360, lineHeight: 1.6 }}>
            A CHRONICLE OF HANDS-ON ENGINEERING — FROM FUNDAMENTALS TO CONTAINERS, CLOUD, AND MACHINE LEARNING.
          </div>
        </div>

        {/* Vertical Timeline */}
        <div
          className="timeline-container"
          style={{
            position: 'relative',
            paddingLeft: 'clamp(28px, 5vw, 52px)',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {/* Base rail */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 8,
              top: 6,
              bottom: 6,
              width: 2,
              background: 'rgba(255, 255, 255, 0.08)',
            }}
          />
          {/* Animated crimson scroll progress rail */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 8,
              top: 6,
              bottom: 6,
              width: 2,
              background: '#FF2638',
              boxShadow: '0 0 14px rgba(255, 38, 56, 0.7)',
            }}
          />

          {BUILD_LOG_DATA.map((entry) => (
            <article
              key={entry.id}
              className="log-entry cyber-panel"
              style={{
                position: 'relative',
                padding: 'clamp(18px, 3vw, 26px)',
              }}
            >
              {/* Diamond timeline node */}
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: 'calc(-1 * clamp(28px, 5vw, 52px) + 3px)',
                  top: 26,
                  width: 12,
                  height: 12,
                  background: '#050505',
                  border: '2px solid #FF2638',
                  transform: 'rotate(45deg)',
                  boxShadow: '0 0 12px rgba(255, 38, 56, 0.55)',
                }}
              />

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                  marginBottom: 8,
                }}
              >
                <div className="font-mono-tech" style={{ fontSize: 10.5, letterSpacing: '0.16em', color: '#FF2638' }}>
                  LOG {entry.index} // {entry.tag}
                </div>

                {entry.verifiedDate && (
                  <span
                    className="font-mono-tech"
                    style={{
                      fontSize: 10,
                      padding: '4px 10px',
                      background: 'rgba(255, 38, 56, 0.14)',
                      border: '1px solid rgba(255, 38, 56, 0.45)',
                      color: '#EAEAEA',
                    }}
                  >
                    {entry.verifiedDate}
                  </span>
                )}
              </div>

              <h3 className="font-grotesk" style={{ margin: '0 0 8px 0', fontSize: 'clamp(19px, 2.2vw, 24px)', fontWeight: 700, color: '#EAEAEA' }}>
                {entry.title}
              </h3>

              <p style={{ margin: '0 0 14px 0', fontSize: 14.5, lineHeight: 1.65, color: '#9E9E9E', maxWidth: 820 }}>
                {entry.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {entry.stack.map((item) => (
                  <span
                    key={item}
                    className="font-mono-tech"
                    style={{
                      fontSize: 10,
                      padding: '4px 8px',
                      background: '#050505',
                      border: '1px solid rgba(255,255,255,0.09)',
                      color: '#EAEAEA',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
