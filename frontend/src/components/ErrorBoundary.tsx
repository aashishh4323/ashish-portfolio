import React from "react";

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    if (import.meta.env.DEV) {
      console.error("UI ErrorBoundary caught:", error.message);
    }
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-black">
          <p className="font-plex-mono text-sm uppercase tracking-widest text-[#616161]">
            Recovery Mode
          </p>
          <h1 className="mt-3 text-3xl font-medium">Something went wrong rendering this view.</h1>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full border border-[#aeaeae] px-7 py-3 text-base font-normal transition hover:bg-black hover:text-white"
          >
            Reload Portfolio
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
