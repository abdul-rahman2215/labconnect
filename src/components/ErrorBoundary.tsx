import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTitle?: string;
  fallbackMessage?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Handled via accessible fallback state
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="border border-[#DCE2E9] bg-[#FFFFFF] p-6 text-[#151923]"
        >
          <p className="font-mono-tech text-xs text-[#B42318] mb-2">
            Visualization Fallback
          </p>
          <h3 className="font-display text-lg font-semibold mb-2">
            {this.props.fallbackTitle || 'Interactive visual unavailable'}
          </h3>
          <p className="text-sm text-[#596473]">
            {this.props.fallbackMessage ||
              'Essential test information, preparation guidance, and request forms remain fully accessible.'}
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
