'use client';

import { Wallet } from 'lucide-react';
import { useState } from 'react';

export function ConnectWallet() {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState('');

  const handleConnect = () => {
    // Simulate wallet connection
    setIsConnected(true);
    setAddress('0x1234...5678');
  };

  if (isConnected) {
    return (
      <div className="flex items-center space-x-2 px-4 py-2 rounded-md bg-surface border" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>
        <div className="w-2 h-2 rounded-full bg-success"></div>
        <span className="text-sm font-medium text-fg">{address}</span>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      className="btn-primary flex items-center space-x-2"
    >
      <Wallet className="w-4 h-4" />
      <span>Connect Wallet</span>
    </button>
  );
}
