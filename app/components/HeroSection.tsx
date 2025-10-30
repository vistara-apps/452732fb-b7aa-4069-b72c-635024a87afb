'use client';

import { Sparkles, ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="text-center py-12 md:py-20">
      <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border mb-6" style={{ borderColor: 'rgba(0, 82, 255, 0.3)' }}>
        <Sparkles className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-primary">New on Base</span>
      </div>

      <h1 className="text-4xl md:text-6xl font-bold text-fg mb-6 leading-tight">
        Unlock Premium Content
        <br />
        <span className="text-primary">Directly in Farcaster</span>
      </h1>

      <p className="text-lg md:text-xl text-fg/70 mb-8 max-w-2xl mx-auto">
        Discover exclusive content from your favorite creators. Pay once, access forever. 
        All powered by Base blockchain.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button className="btn-primary flex items-center space-x-2 text-lg px-8 py-4">
          <span>Explore Content</span>
          <ArrowRight className="w-5 h-5" />
        </button>
        <button className="btn-secondary text-lg px-8 py-4">
          Become a Creator
        </button>
      </div>
    </section>
  );
}
