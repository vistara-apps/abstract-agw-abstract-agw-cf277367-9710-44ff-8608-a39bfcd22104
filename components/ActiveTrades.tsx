'use client';

import { ClockIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline';

interface Trade {
  id: string;
  asset: string;
  type: 'call' | 'put';
  amount: number;
  openPrice: number;
  currentPrice: number;
  expiration: string;
  profit: number;
}

export function ActiveTrades() {
  const trades: Trade[] = [
    {
      id: '1',
      asset: 'EUR/USD',
      type: 'call',
      amount: 10,
      openPrice: 1.0856,
      currentPrice: 1.0862,
      expiration: '2m 34s',
      profit: 0.85,
    },
    {
      id: '2',
      asset: 'BTC/USD',
      type: 'put',
      amount: 25,
      openPrice: 43250,
      currentPrice: 43180,
      expiration: '4m 12s',
      profit: 1.92,
    },
  ];

  return (
    <div className="p-6 bg-gray-900 border border-gray-800 rounded-lg">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Active Trades</h3>
        <div className="flex items-center gap-2 text-gray-400">
          <ClockIcon className="h-5 w-5" />
          <span className="text-sm">Live</span>
        </div>
      </div>

      {trades.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No active trades</p>
      ) : (
        <div className="space-y-4">
          {trades.map((trade) => (
            <div
              key={trade.id}
              className="p-4 bg-gray-800 border border-gray-700 rounded-lg"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      trade.type === 'call' ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  >
                    {trade.type === 'call' ? (
                      <ArrowTrendingUpIcon className="h-5 w-5 text-white" />
                    ) : (
                      <ArrowTrendingDownIcon className="h-5 w-5 text-white" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{trade.asset}</h4>
                    <p className="text-sm text-gray-400">
                      {trade.type.toUpperCase()} • ${trade.amount}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-400">Expires in</p>
                  <p className="text-white font-semibold">{trade.expiration}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-700">
                <div>
                  <p className="text-xs text-gray-500">Open Price</p>
                  <p className="text-white font-medium">{trade.openPrice}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Current Price</p>
                  <p className="text-white font-medium">{trade.currentPrice}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Profit</p>
                  <p className="text-green-500 font-medium">+${trade.profit}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
