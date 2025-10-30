'use client';

import { ContentCard } from './ContentCard';

const mockContent = [
  {
    id: '1',
    title: 'Advanced DeFi Strategies for 2024',
    creator: 'CryptoGuru',
    creatorAvatar: '👨‍💼',
    preview: 'Learn the latest yield farming techniques and risk management strategies...',
    price: '0.005',
    currency: 'ETH',
    unlocks: 234,
    category: 'DeFi',
    isLocked: true,
  },
  {
    id: '2',
    title: 'NFT Market Analysis: Hidden Gems',
    creator: 'ArtCollector',
    creatorAvatar: '🎨',
    preview: 'Discover undervalued NFT projects with massive potential...',
    price: '0.003',
    currency: 'ETH',
    unlocks: 156,
    category: 'NFTs',
    isLocked: true,
  },
  {
    id: '3',
    title: 'Building on Base: Complete Guide',
    creator: 'DevMaster',
    creatorAvatar: '💻',
    preview: 'Step-by-step tutorial for deploying your first dApp on Base...',
    price: '0.008',
    currency: 'ETH',
    unlocks: 412,
    category: 'Development',
    isLocked: true,
  },
  {
    id: '4',
    title: 'Farcaster Growth Hacks',
    creator: 'SocialPro',
    creatorAvatar: '📱',
    preview: 'Proven strategies to grow your Farcaster following organically...',
    price: '0.004',
    currency: 'ETH',
    unlocks: 289,
    category: 'Social',
    isLocked: true,
  },
  {
    id: '5',
    title: 'Token Economics Masterclass',
    creator: 'EconExpert',
    creatorAvatar: '📊',
    preview: 'Deep dive into tokenomics design and sustainable models...',
    price: '0.010',
    currency: 'ETH',
    unlocks: 178,
    category: 'Economics',
    isLocked: true,
  },
  {
    id: '6',
    title: 'Security Best Practices',
    creator: 'SecureChain',
    creatorAvatar: '🔒',
    preview: 'Essential security measures for protecting your crypto assets...',
    price: '0.006',
    currency: 'ETH',
    unlocks: 345,
    category: 'Security',
    isLocked: true,
  },
];

export function ContentGrid() {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-fg">Featured Content</h2>
        <div className="flex space-x-2">
          <button className="px-4 py-2 rounded-md bg-primary text-white text-sm font-medium">
            All
          </button>
          <button className="px-4 py-2 rounded-md bg-surface text-fg/70 text-sm font-medium hover:bg-surface/80 transition-colors duration-200">
            DeFi
          </button>
          <button className="px-4 py-2 rounded-md bg-surface text-fg/70 text-sm font-medium hover:bg-surface/80 transition-colors duration-200">
            NFTs
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockContent.map((content) => (
          <ContentCard key={content.id} content={content} />
        ))}
      </div>
    </section>
  );
}
