/**
 * Error boundary view.
 */

import { Component } from "react";

class ErrorBoundary extends Component {
  state = { hasError: false };

  /**
   * Loads derived state from error.
   */
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  /**
   * Helper that handles component did catch.
   */
  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
  }

  /**
   * Helper that handles render.
   */
  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div role="alert" className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-6 text-center">
        <h2 className="text-xl font-semibold text-gray-800">This page could not be shown</h2>
        <p className="max-w-md text-sm text-gray-600">Reload the page to try again.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Reload page
        </button>
      </div>
    );
  }
}

export default ErrorBoundary;
