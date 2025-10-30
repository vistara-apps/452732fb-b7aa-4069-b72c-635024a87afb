# Exclusive Content Hub

A Base Mini App for unlocking and monetizing premium content directly within Farcaster.

## Features

- 🔐 **Content Paywall**: Creators can gate premium content behind one-time payments
- 💎 **Instant Unlocking**: Users pay once and access content forever
- 🎨 **Beautiful UI**: Modern, sleek design with BASE theme
- ⚡ **Gas Sponsorship**: Seamless transactions with sponsored gas fees
- 🔔 **Notifications**: Get notified about new exclusive content
- 📱 **Mobile-First**: Optimized for Farcaster's mobile experience

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (L2)
- **Wallet**: OnchainKit for wallet connection and transactions
- **Social**: Farcaster Mini App SDK
- **Styling**: Tailwind CSS with BASE theme
- **TypeScript**: Full type safety

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── components/          # Reusable UI components
│   ├── Header.tsx      # App header with navigation
│   ├── ContentCard.tsx # Content preview and unlock UI
│   └── StatsCard.tsx   # Statistics display
├── layout.tsx          # Root layout with providers
├── page.tsx            # Main page component
├── providers.tsx       # OnchainKit and React Query setup
└── globals.css         # Global styles and BASE theme

public/
└── .well-known/
    └── farcaster.json  # Farcaster Mini App manifest
```

## Key Features Implementation

### Content Unlocking Flow
1. User discovers content in their Farcaster feed
2. Clicks "Unlock Content" button
3. Connects wallet via OnchainKit
4. Confirms transaction (gas sponsored)
5. Instantly accesses full content

### Creator Dashboard
- Upload content to IPFS/Arweave
- Set pricing and preview text
- Track unlocks and earnings
- Manage content library

### Social Features
- Share unlocked content with followers
- Display "Paid Access" badges
- Notifications for new content
- Creator profiles with Basename support

## Deployment

1. Build the app:
```bash
npm run build
```

2. Deploy to Vercel or your preferred hosting platform

3. Update the manifest URLs in `public/.well-known/farcaster.json`

4. Submit to Farcaster Mini Apps directory

## Environment Variables

- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
- `NEXT_PUBLIC_BASE_RPC_URL`: Base mainnet RPC endpoint
- `NEXT_PUBLIC_BASE_TESTNET_RPC_URL`: Base testnet RPC endpoint

## License

MIT
