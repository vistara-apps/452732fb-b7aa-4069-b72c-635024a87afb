import { Sparkles } from 'lucide-react';

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <div className="text-center">
        <Sparkles className="w-12 h-12 mx-auto mb-4 text-primary animate-pulse" />
        <p className="text-fg/60">Loading...</p>
      </div>
    </div>
  );
}
