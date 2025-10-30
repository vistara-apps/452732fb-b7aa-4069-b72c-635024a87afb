'use client';

import { X, Lock, CheckCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';

interface PaywallModalProps {
  content: {
    id: string;
    title: string;
    creator: string;
    creatorAvatar: string;
    price: string;
    currency: string;
  };
  onClose: () => void;
}

export function PaywallModal({ content, onClose }: PaywallModalProps) {
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  const handleUnlock = async () => {
    setStatus('processing');
    
    // Simulate transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setStatus('success');
    
    // Auto-close after success
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="card max-w-md w-full relative animate-in fade-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-md hover:bg-surface/80 transition-colors duration-200"
        >
          <X className="w-5 h-5 text-fg/60" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 text-3xl">
            {content.creatorAvatar}
          </div>
          <h2 className="text-2xl font-bold text-fg mb-2">{content.title}</h2>
          <p className="text-fg/60">by {content.creator}</p>
        </div>

        {status === 'idle' && (
          <>
            <div className="card bg-bg/50 mb-6 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-fg/70">Price</span>
                <span className="text-xl font-bold text-fg">
                  {content.price} {content.currency}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-fg/70">Gas Fee</span>
                <span className="text-success">Sponsored ✨</span>
              </div>
            </div>

            <button
              onClick={handleUnlock}
              className="w-full btn-primary flex items-center justify-center space-x-2 text-lg py-4"
            >
              <Lock className="w-5 h-5" />
              <span>Unlock Content</span>
            </button>

            <p className="text-xs text-fg/50 text-center mt-4">
              One-time payment • Lifetime access • Secure on Base
            </p>
          </>
        )}

        {status === 'processing' && (
          <div className="text-center py-8">
            <Loader2 className="w-12 h-12 mx-auto mb-4 text-primary animate-spin" />
            <p className="text-lg font-semibold text-fg mb-2">Processing Transaction</p>
            <p className="text-sm text-fg/60">Please wait while we unlock your content...</p>
          </div>
        )}

        {status === 'success' && (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 mx-auto mb-4 text-success" />
            <p className="text-lg font-semibold text-fg mb-2">Content Unlocked! 🎉</p>
            <p className="text-sm text-fg/60">You now have lifetime access to this content</p>
          </div>
        )}
      </div>
    </div>
  );
}
