# IQOption AutoTrader - Abstract AGW dApp

Automated IQ Option trading platform with strategy management and real-time analytics, built on Abstract L2 with Abstract Global Wallet integration.

## Features

- **Abstract Global Wallet Integration**: Seamless login with email, social accounts, or passkeys
- **Strategy Automation**: Deploy and execute trading strategies 24/7
- **Prebuilt Strategies**: RSI, MACD, Martingale, EMA Crossover, and more
- **Risk Management**: Automated risk controls and position sizing
- **Real-time Analytics**: Live performance monitoring and trade tracking
- **Backtesting Engine**: Test strategies against historical data
- **Demo & Live Modes**: Practice with demo accounts before going live

## Tech Stack

- **Frontend**: Next.js 15 + React 19 + TypeScript
- **Blockchain**: Abstract L2 (Testnet Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **State Management**: React Query + Wagmi v2

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Abstract Global Wallet

This dApp uses Abstract Global Wallet (AGW) for user authentication:

- **Chain**: Abstract Testnet (Chain ID: 11124)
- **RPC**: https://api.testnet.abs.xyz
- **Explorer**: https://explorer.testnet.abs.xyz

Users can sign up once using:
- Email
- Social accounts (Google, Apple, etc.)
- Passkeys

The wallet works across ALL applications on Abstract L2.

## IQ Option Integration

To use the trading features:

1. Connect your Abstract Wallet
2. Navigate to "IQ Option" settings
3. Enter your IQ Option credentials
4. Start with demo mode to test strategies
5. Deploy live strategies when ready

## Security

- All credentials are encrypted before storage
- Session tokens are securely managed
- Risk management rules protect your capital
- Demo mode available for risk-free testing

## Deployment

Build for production:

```bash
npm run build
npm start
```

## License

MIT License - see LICENSE file for details

## Support

For issues or questions, please open an issue on GitHub.

## Disclaimer

Trading involves risk. This software is provided as-is without any guarantees. Always start with demo mode and never risk more than you can afford to lose.
