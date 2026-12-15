import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Copy, Terminal, Volume2, Zap } from 'lucide-react';
import { CONTACT_DATA, NAV_ITEMS, OWNER_PROFILE } from '../data/portfolio';
import { soundEngine } from '../audio/soundEngine';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onToggleMute: () => void;
  onToggleGlitch: () => void;
  onNotify: (msg: string) => void;
}

interface ActionEntry {
  id: string;
  label: string;
  tag: string;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onToggleMute,
  onToggleGlitch,
  onNotify,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const actions = useMemo<ActionEntry[]>(() => {
    const navActions: ActionEntry[] = NAV_ITEMS.map((item) => ({
      id: `jump-${item.id}`,
      label: `JUMP TO ${item.label}`,
      tag: 'NAVIGATION',
      run: () => {
        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    }));

    return [
      ...navActions,
      {
        id: 'copy-email',
        label: `COPY EMAIL (${CONTACT_DATA.email})`,
        tag: 'CLIPBOARD',
        run: () => {
          void navigator.clipboard?.writeText(CONTACT_DATA.email);
          onNotify('EMAIL COPIED TO CLIPBOARD');
          onClose();
        },
      },
      {
        id: 'open-github',
        label: 'OPEN GITHUB PROFILE (Milan41Sy)',
        tag: 'EXTERNAL',
        run: () => {
          window.open(CONTACT_DATA.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        label: 'OPEN LINKEDIN PROFILE (Milan Sunny)',
        tag: 'EXTERNAL',
        run: () => {
          window.open(CONTACT_DATA.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'toggle-glitch',
        label: 'TOGGLE GLITCH INTERFACE MODE',
        tag: 'SYSTEM FX',
        run: () => {
          onToggleGlitch();
          onClose();
        },
      },
      {
        id: 'toggle-audio',
        label: 'TOGGLE SYSTEM AUDIO',
        tag: 'AUDIO',
        run: () => {
          onToggleMute();
          onClose();
        },
      },
    ];
  }, [onClose, onNotify, onToggleGlitch, onToggleMute]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick Command Palette"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 6500,
        background: 'rgba(5, 5, 5, 0.85)',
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
          width: 'min(620px, 100%)',
          background: '#0D0D0D',
          padding: 0,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 18px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Terminal size={15} color="#FF2638" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${OWNER_PROFILE.brand} commands (projects, github, linkedin, glitch...)`}
            aria-label="Filter commands"
            className="font-mono-tech"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#EAEAEA',
              fontSize: 13,
            }}
          />
          <button
            type="button"
            onClick={onClose}
            className="font-mono-tech"
            style={{
              background: '#161616',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#858585',
              padding: '4px 8px',
              fontSize: 10,
              cursor: 'pointer',
            }}
          >
            ESC
          </button>
        </div>

        <div style={{ maxHeight: 360, overflowY: 'auto', padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {filtered.length === 0 ? (
            <div className="font-mono-tech" style={{ padding: 20, fontSize: 12, color: '#858585', textAlign: 'center' }}>
              NO MATCHING COMMANDS
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  item.run();
                }}
                onMouseEnter={() => soundEngine.playHover()}
                className="font-mono-tech"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '10px 12px',
                  background: '#111111',
                  border: '1px solid rgba(255,255,255,0.06)',
                  color: '#EAEAEA',
                  fontSize: 12,
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  {item.tag === 'EXTERNAL' && <ArrowUpRight size={13} color="#FF2638" />}
                  {item.tag === 'CLIPBOARD' && <Copy size={13} color="#FF2638" />}
                  {item.tag === 'SYSTEM FX' && <Zap size={13} color="#FF2638" />}
                  {item.tag === 'AUDIO' && <Volume2 size={13} color="#FF2638" />}
                  {item.tag === 'NAVIGATION' && <span style={{ color: '#FF2638' }}>&gt;</span>}
                  {item.label}
                </span>
                <span style={{ fontSize: 10, color: '#858585' }}>{item.tag}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
