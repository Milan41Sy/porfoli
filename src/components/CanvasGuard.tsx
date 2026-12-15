import React from 'react';

interface CanvasGuardProps {
  children: React.ReactNode;
  fallbackLabel?: string;
}

export class CanvasGuard extends React.Component<
  CanvasGuardProps,
  { hasError: boolean }
> {
  constructor(props: CanvasGuardProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="font-mono-tech"
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            placeItems: 'center',
            background: 'radial-gradient(circle, rgba(255,38,56,0.16) 0%, #050505 70%)',
            color: '#858585',
            fontSize: 11,
            letterSpacing: '0.16em',
            textAlign: 'center',
            padding: 16,
          }}
        >
          {this.props.fallbackLabel ?? '3D CORE STANDBY // SOFTWARE RENDERER'}
        </div>
      );
    }

    return this.props.children;
  }
}
