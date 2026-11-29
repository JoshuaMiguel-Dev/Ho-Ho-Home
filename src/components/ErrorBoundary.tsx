import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AppLogoSvg } from '../art/AppLogoSvg';
import { appName } from '../config/app';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Keep error handling local with no external telemetry
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh bg-cream px-4 py-10 flex items-center justify-center">
          <main className="diorama-card w-full max-w-md bg-snow p-6 text-center">
            <AppLogoSvg className="mx-auto h-20 w-20" />
            <h1 className="mt-4 text-[24px] font-semibold text-pine">
              Oh no — a tangled string of lights!
            </h1>
            <p className="mt-2 text-base text-cocoa">
              {appName} ran into an unexpected snag. Your saved room is still
              safe in this browser.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="diorama-btn mt-5 bg-cranberry px-6 py-2.5 text-base font-bold text-white cursor-pointer"
            >
              Reload {appName}
            </button>
          </main>
        </div>
      );
    }

    return this.props.children;
  }
}
