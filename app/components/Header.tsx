'use client';

import { Sparkles, Menu } from 'lucide-react';
import { ConnectWallet } from './ConnectWallet';
import { useState } from 'react';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b backdrop-blur-lg" style={{ borderColor: 'rgba(255, 255, 255, 0.1)', backgroundColor: 'rgba(10, 25, 41, 0.8)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-fg">Exclusive Content Hub</h1>
              <p className="text-xs text-fg/60">Powered by Base</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <nav className="flex space-x-6">
              <a href="#discover" className="text-fg/80 hover:text-primary transition-colors duration-200">
                Discover
              </a>
              <a href="#creators" className="text-fg/80 hover:text-primary transition-colors duration-200">
                Creators
              </a>
              <a href="#my-content" className="text-fg/80 hover:text-primary transition-colors duration-200">
                My Content
              </a>
            </nav>
            <ConnectWallet />
          </div>

          <button
            className="md:hidden p-2 rounded-md hover:bg-surface transition-colors duration-200"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu className="w-6 h-6 text-fg" />
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden py-4 border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
            <nav className="flex flex-col space-y-3">
              <a href="#discover" className="text-fg/80 hover:text-primary transition-colors duration-200 px-2 py-1">
                Discover
              </a>
              <a href="#creators" className="text-fg/80 hover:text-primary transition-colors duration-200 px-2 py-1">
                Creators
              </a>
              <a href="#my-content" className="text-fg/80 hover:text-primary transition-colors duration-200 px-2 py-1">
                My Content
              </a>
              <div className="pt-2">
                <ConnectWallet />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
