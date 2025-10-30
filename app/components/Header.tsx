'use client';

import { Menu, Bell, User } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-accent-light flex items-center justify-center">
              <span className="text-2xl">🔐</span>
            </div>
            <span className="font-bold text-lg hidden sm:block">
              Exclusive Hub
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              className="p-2 rounded-lg hover:bg-bg transition-all duration-200 relative"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
            </button>
            
            <button
              className="p-2 rounded-lg hover:bg-bg transition-all duration-200"
              aria-label="Profile"
            >
              <User className="w-5 h-5" />
            </button>

            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 rounded-lg hover:bg-bg transition-all duration-200 md:hidden"
              aria-label="Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMenu && (
        <div className="md:hidden border-t border-surface bg-surface/95 backdrop-blur-sm">
          <div className="px-4 py-3 space-y-2">
            <a href="#" className="block px-4 py-2 rounded-lg hover:bg-bg transition-all duration-200">
              Discover
            </a>
            <a href="#" className="block px-4 py-2 rounded-lg hover:bg-bg transition-all duration-200">
              My Content
            </a>
            <a href="#" className="block px-4 py-2 rounded-lg hover:bg-bg transition-all duration-200">
              Create
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
