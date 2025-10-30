# Exclusive Content Hub - Base Mini App

A production-ready Base Mini App for monetizing exclusive content directly within Farcaster.

## Features

- 🔒 **Content Paywall**: Creators can gate premium content behind one-time payments
- 💳 **Seamless Payments**: Gas-sponsored transactions via OnchainKit
- 🎨 **Modern UI**: BASE theme with dark blue background and Base blue accents
- 📱 **Mobile-First**: Optimized for Farcaster's mobile experience
- ⚡ **Fast**: Built with Next.js 15 and React 19

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Blockchain**: Base (L2)
- **Wallet**: OnchainKit + Coinbase Wallet
- **Social**: Farcaster Mini App SDK
- **Styling**: Tailwind CSS with BASE theme

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local`:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── ContentGrid.tsx # Content listing
│   ├── ContentCard.tsx # Individual content cards
│   └── PaywallModal.tsx # Payment modal
├── layout.tsx          # Root layout
├── page.tsx            # Home page
├── providers.tsx       # Context providers
└── globals.css         # Global styles

public/
└── .well-known/
    └── farcaster.json  # Mini App manifest
```

## Key Features Implementation

### Content Unlocking Flow
1. User discovers content in Farcaster feed
2. Clicks "Unlock Content" button
3. Connects wallet (if needed)
4. Confirms transaction (gas sponsored)
5. Gains lifetime access to content

### Creator Dashboard
- Upload exclusive content
- Set pricing
- Track sales and analytics
- Receive notifications on purchases

### Social Integration
- Share unlocked content
- Display "Paid Access" badges
- Compose casts with content previews
- Farcaster notifications

## Deployment

Deploy to Vercel:

```bash
npm run build
vercel deploy
```

## Environment Variables

- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: OnchainKit API key
- `NEXT_PUBLIC_CHAIN_ID`: Base chain ID (8453)
- `NEXT_PUBLIC_RPC_URL`: Base RPC endpoint

## License

MIT
