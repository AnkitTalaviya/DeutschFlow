/**
 * Catches a render error inside one screen.
 *
 * Without this, a single screen throwing unmounts the whole React tree and the
 * visitor gets a blank white page with no way back — the worst possible failure
 * for a public website, because it looks like the site is down rather than like
 * one page misbehaved. The chrome (sidebar, tab bar, top bar) lives outside this
 * boundary, so navigation survives and the user can simply go somewhere else.
 */
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
  /** Changing this resets the boundary — pass the current view. */
  resetKey?: string;
  /** Rendered when recovery needs to leave the broken screen. */
  onGoHome?: () => void;
}

interface State {
  error: Error | null;
}

export class ScreenErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidUpdate(prevProps: Props) {
    // Navigating away from a broken screen should clear the error, otherwise
    // the boundary keeps showing the fallback over the screen the user just
    // asked for.
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Screen crashed:', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div
        role="alert"
        className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border border-df-line bg-df-s1 px-6 py-12 text-center"
      >
        <h2 className="font-display text-2xl tracking-tight text-df-tx">
          This screen ran into a problem
        </h2>
        <p className="text-sm leading-relaxed text-df-tx3">
          Nothing you have learned is affected — your progress and review
          schedule are saved on the server, not on this page.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => this.setState({ error: null })}
            className="inline-flex items-center gap-2 rounded-xl bg-df-coral px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#ff7f5f]"
          >
            <RefreshCw size={15} />
            Try again
          </button>
          {this.props.onGoHome && (
            <button
              onClick={this.props.onGoHome}
              className="rounded-xl border border-df-line bg-df-s2 px-5 py-2.5 text-sm font-semibold text-df-tx2 transition-colors hover:text-df-tx"
            >
              Back to Heute
            </button>
          )}
        </div>
      </div>
    );
  }
}
