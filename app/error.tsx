'use client';

import { useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-surface rounded-lg p-8 text-center shadow-card">
        <div className="w-16 h-16 bg-danger/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-danger" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Something went wrong!</h2>
        <p className="text-fg/60 mb-6">
          We encountered an error while loading the content. Please try again.
        </p>
        <button
          onClick={reset}
          className="w-full bg-accent hover:bg-accent-light text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-button"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
