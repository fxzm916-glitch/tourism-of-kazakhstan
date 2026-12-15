import React from 'react';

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

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center px-6 py-16 bg-[#FFFFFF]">
          <div className="max-w-lg w-full border border-[#241A2E]/15 bg-[#F7F3ED] p-8 text-center">
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
              OBSERVATORY RECOVERY
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#241A2E]">
              Sahifani yuklashda xatolik yuz berdi
            </h2>
            <p className="mt-2 text-sm text-[#25252B]/75">
              An unexpected display issue occurred. Please reload or return to the primary accommodation panel.
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('#/')}
              className="mt-6 px-5 py-2.5 bg-[#241A2E] text-white text-xs font-semibold hover:bg-[#672F46] transition-colors cursor-pointer"
            >
              Reload Observatory
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
