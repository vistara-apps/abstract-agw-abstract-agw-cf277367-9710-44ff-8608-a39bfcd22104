import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'IQOption AutoTrader - Automated Trading Platform',
  description: 'Automated IQ Option trading with strategy management and real-time analytics on Abstract L2',
  keywords: ['IQOption', 'AutoTrader', 'Trading Bot', 'Abstract', 'AGW', 'Blockchain'],
  openGraph: {
    title: 'IQOption AutoTrader',
    description: 'Automated trading strategies with real-time analytics',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
