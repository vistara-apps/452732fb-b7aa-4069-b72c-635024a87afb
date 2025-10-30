'use client';

import { Lock, Users, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { PaywallModal } from './PaywallModal';

interface ContentCardProps {
  content: {
    id: string;
    title: string;
    creator: string;
    creatorAvatar: string;
    preview: string;
    price: string;
    currency: string;
    unlocks: number;
    category: string;
    isLocked: boolean;
  };
}

export function ContentCard({ content }: ContentCardProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="card group hover:shadow-xl transition-all duration-300 cursor-pointer" onClick={() => setShowModal(true)}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-xl">
              {content.creatorAvatar}
            </div>
            <div>
              <p className="font-semibold text-fg">{content.creator}</p>
              <p className="text-xs text-fg/60">{content.category}</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
            {content.price} {content.currency}
          </span>
        </div>

        <h3 className="text-lg font-bold text-fg mb-2 group-hover:text-primary transition-colors duration-200">
          {content.title}
        </h3>

        <p className="text-sm text-fg/70 mb-4 line-clamp-2">
          {content.preview}
        </p>

        <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          <div className="flex items-center space-x-2 text-sm text-fg/60">
            <Users className="w-4 h-4" />
            <span>{content.unlocks} unlocks</span>
          </div>

          {content.isLocked ? (
            <button className="flex items-center space-x-2 px-4 py-2 rounded-md bg-primary text-white text-sm font-medium hover:bg-accent transition-colors duration-200">
              <Lock className="w-4 h-4" />
              <span>Unlock</span>
            </button>
          ) : (
            <button className="flex items-center space-x-2 px-4 py-2 rounded-md bg-success text-white text-sm font-medium">
              <ExternalLink className="w-4 h-4" />
              <span>View</span>
            </button>
          )}
        </div>
      </div>

      {showModal && (
        <PaywallModal
          content={content}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
