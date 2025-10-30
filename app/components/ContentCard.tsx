'use client';

import { Lock, Unlock, Users, Share2 } from 'lucide-react';
import { useState } from 'react';

interface Content {
  id: string;
  title: string;
  preview: string;
  price: string;
  creator: {
    name: string;
    avatar: string;
  };
  unlocked: boolean;
  accessCount: number;
}

interface ContentCardProps {
  content: Content;
}

export function ContentCard({ content }: ContentCardProps) {
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleUnlock = async () => {
    setIsUnlocking(true);
    // Simulate transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsUnlocking(false);
    // In production, this would trigger the OnchainKit transaction flow
  };

  return (
    <div className="bg-surface rounded-lg overflow-hidden shadow-card hover:shadow-xl transition-all duration-300 animate-fade-in group">
      {/* Content Preview */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-xl">
              {content.creator.avatar}
            </div>
            <div>
              <p className="font-medium">{content.creator.name}</p>
              <p className="text-sm text-fg/60">Creator</p>
            </div>
          </div>
          {content.unlocked ? (
            <div className="px-3 py-1 bg-success/20 text-success rounded-full text-xs font-medium flex items-center gap-1">
              <Unlock className="w-3 h-3" />
              Unlocked
            </div>
          ) : (
            <div className="px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-medium flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Locked
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-200">
          {content.title}
        </h3>

        <p className="text-fg/70 text-sm mb-4 line-clamp-3">
          {content.preview}
        </p>

        <div className="flex items-center justify-between text-sm text-fg/60 mb-4">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{content.accessCount} unlocks</span>
          </div>
          <div className="font-bold text-accent">
            {content.price} ETH
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {content.unlocked ? (
            <>
              <button className="flex-1 bg-accent hover:bg-accent-light text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-button">
                Read Full Content
              </button>
              <button className="p-3 bg-surface hover:bg-bg rounded-lg transition-all duration-200 border border-accent/20">
                <Share2 className="w-5 h-5 text-accent" />
              </button>
            </>
          ) : (
            <button
              onClick={handleUnlock}
              disabled={isUnlocking}
              className="w-full bg-accent hover:bg-accent-light text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-button disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isUnlocking ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Unlocking...
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  Unlock for {content.price} ETH
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
