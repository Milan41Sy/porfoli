import React, { useEffect, useRef, useState } from 'react';

interface HoverMeta {
  type: 'default' | 'interactive' | 'text';
  label: string;
}

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hoverMeta, setHoverMeta] = useState<HoverMeta>({ type: 'default', label: '' });
  const [pressed, setPressed] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HoverMeta>({ type: 'default', label: '' });

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!media.matches || motion.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest(
        'a, button, input, textarea, select, [data-cursor="interactive"]'
      ) as HTMLElement | null;

      let nextType: HoverMeta['type'] = 'default';
      let nextLabel = '';

      if (interactiveEl) {
        nextType = 'interactive';
        const custom = interactiveEl.getAttribute('data-cursor-label');
        if (custom) {
          nextLabel = custom;
        } else if (interactiveEl.tagName === 'A') {
          nextLabel = 'OPEN';
        } else if (interactiveEl.tagName === 'INPUT' || interactiveEl.tagName === 'TEXTAREA') {
          nextLabel = 'INPUT';
        }
      } else if (target?.closest('p, h1, h2, h3, li, code')) {
        nextType = 'text';
      }

      if (metaRef.current.type !== nextType || metaRef.current.label !== nextLabel) {
        metaRef.current = { type: nextType, label: nextLabel };
        setHoverMeta(metaRef.current);
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const tick = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const isInteractive = hoverMeta.type === 'interactive';
  const size = isInteractive ? 44 : hoverMeta.type === 'text' ? 26 : 30;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: -size / 2,
          left: -size / 2,
          width: size,
          height: size,
          border: `1px solid ${isInteractive ? '#FF2638' : 'rgba(234, 234, 234, 0.45)'}`,
          background: isInteractive ? 'rgba(255, 38, 56, 0.1)' : 'transparent',
          pointerEvents: 'none',
          zIndex: 9998,
          transition:
            'width 0.18s ease, height 0.18s ease, top 0.18s ease, left 0.18s ease, border-color 0.18s ease, rotate 0.22s ease',
          scale: pressed ? '0.82' : '1',
          rotate: isInteractive ? '45deg' : '0deg',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: -1,
            left: -1,
            width: 5,
            height: 5,
            borderTop: '1px solid #FF2638',
            borderLeft: '1px solid #FF2638',
          }}
        />
        <span
          style={{
            position: 'absolute',
            bottom: -1,
            right: -1,
            width: 5,
            height: 5,
            borderBottom: '1px solid #FF2638',
            borderRight: '1px solid #FF2638',
          }}
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: -3,
          left: -3,
          width: 6,
          height: 6,
          background: isInteractive ? '#FF2638' : '#EAEAEA',
          boxShadow: '0 0 10px rgba(255, 38, 56, 0.75)',
          pointerEvents: 'none',
          zIndex: 9999,
        }}
      >
        {hoverMeta.label && (
          <span
            className="font-mono-tech"
            style={{
              position: 'absolute',
              left: 18,
              top: -8,
              padding: '2px 6px',
              background: '#050505',
              border: '1px solid #FF2638',
              color: '#FF2638',
              fontSize: 9,
              letterSpacing: '0.14em',
              whiteSpace: 'nowrap',
            }}
          >
            {hoverMeta.label}
          </span>
        )}
      </div>
    </>
  );
};
