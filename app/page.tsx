'use client';

import { useEffect, useState } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';
import { Lock, Unlock, TrendingUp, Users, Zap } from 'lucide-react';
import { ContentCard } from './components/ContentCard';
import { Header } from './components/Header';
import { StatsCard } from './components/StatsCard';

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

export default function Home() {
  const [isReady, setIsReady] = useState(false);
  const [activeTab, setActiveTab] = useState<'discover' | 'unlocked'>('discover');

  // Mock data - replace with real data from your backend
  const [contents] = useState<Content[]>([
    {
      id: '1',
      title: 'Advanced DeFi Strategies for 2024',
      preview: 'Learn the latest yield farming techniques and risk management strategies that top traders use...',
      price: '0.01',
      creator: {
        name: 'CryptoGuru',
        avatar: '👨‍💼',
      },
      unlocked: false,
      accessCount: 234,
    },
    {
      id: '2',
      title: 'NFT Market Analysis: Hidden Gems',
      preview: 'Discover undervalued NFT projects with strong fundamentals and community backing...',
      price: '0.005',
      creator: {
        name: 'NFTExpert',
        avatar: '🎨',
      },
      unlocked: true,
      accessCount: 156,
    },
    {
      id: '3',
      title: 'Building on Base: Complete Guide',
      preview: 'Step-by-step tutorial on deploying your first smart contract on Base L2...',
      price: '0.015',
      creator: {
        name: 'DevMaster',
        avatar: '👩‍💻',
      },
      unlocked: false,
      accessCount: 89,
    },
  ]);

  useEffect(() => {
    // CRITICAL: Call sdk.actions.ready() to prevent infinite loading
    sdk.actions.ready();
    setIsReady(true);
  }, []);

  const stats = [
    {
      icon: <TrendingUp className="w-5 h-5" />,
      label: 'Total Content',
      value: '1,234',
      trend: '+12%',
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: 'Active Creators',
      value: '456',
      trend: '+8%',
    },
    {
      icon: <Zap className="w-5 h-5" />,
      label: 'Unlocks Today',
      value: '89',
      trend: '+23%',
    },
  ];

  const filteredContents = activeTab === 'unlocked' 
    ? contents.filter(c => c.unlocked)
    : contents;

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="animate-shimmer h-8 w-32 rounded-lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
            Exclusive Content Hub
          </h1>
          <p className="text-lg text-fg/70">
            Unlock premium content from top creators on Base
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 border-b border-surface">
          <button
            onClick={() => setActiveTab('discover')}
            className={`px-6 py-3 font-medium transition-all duration-200 ${
              activeTab === 'discover'
                ? 'text-accent border-b-2 border-accent'
                : 'text-fg/60 hover:text-fg'
            }`}
          >
            <Lock className="w-4 h-4 inline mr-2" />
            Discover
          </button>
          <button
            onClick={() => setActiveTab('unlocked')}
            className={`px-6 py-3 font-medium transition-all duration-200 ${
              activeTab === 'unlocked'
                ? 'text-accent border-b-2 border-accent'
                : 'text-fg/60 hover:text-fg'
            }`}
          >
            <Unlock className="w-4 h-4 inline mr-2" />
            My Content
          </button>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContents.map((content) => (
            <ContentCard key={content.id} content={content} />
          ))}
        </div>

        {filteredContents.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-2">No content yet</h3>
            <p className="text-fg/60">
              {activeTab === 'unlocked' 
                ? 'Start unlocking exclusive content to see it here'
                : 'Check back soon for new content'}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
