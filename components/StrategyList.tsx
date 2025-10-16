'use client';

import { useState } from 'react';
import { 
  PlusIcon, 
  PlayIcon, 
  PauseIcon, 
  TrashIcon 
} from '@heroicons/react/24/outline';

interface Strategy {
  id: string;
  name: string;
  type: string;
  status: 'active' | 'paused' | 'stopped';
  mode: 'live' | 'demo';
  profit: number;
  trades: number;
}

export function StrategyList() {
  const [strategies, setStrategies] = useState<Strategy[]>([
    {
      id: '1',
      name: 'RSI Momentum',
      type: 'RSI',
      status: 'active',
      mode: 'live',
      profit: 456.78,
      trades: 23,
    },
    {
      id: '2',
      name: 'MACD Crossover',
      type: 'MACD',
      status: 'active',
      mode: 'demo',
      profit: 123.45,
      trades: 15,
    },
    {
      id: '3',
      name: 'Martingale EUR/USD',
      type: 'Martingale',
      status: 'paused',
      mode: 'live',
      profit: -89.12,
      trades: 8,
    },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);

  const toggleStrategy = (id: string) => {
    setStrategies(
      strategies.map((s) =>
        s.id === id
          ? { ...s, status: s.status === 'active' ? 'paused' : 'active' }
          : s
      )
    );
  };

  const deleteStrategy = (id: string) => {
    setStrategies(strategies.filter((s) => s.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Trading Strategies</h2>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
        >
          <PlusIcon className="h-5 w-5" />
          <span>New Strategy</span>
        </button>
      </div>

      <div className="space-y-4">
        {strategies.map((strategy) => (
          <div
            key={strategy.id}
            className="p-6 bg-gray-900 border border-gray-800 rounded-lg hover:border-gray-700 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-white">
                    {strategy.name}
                  </h3>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded ${
                      strategy.mode === 'live'
                        ? 'bg-green-500 text-white'
                        : 'bg-blue-500 text-white'
                    }`}
                  >
                    {strategy.mode.toUpperCase()}
                  </span>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded ${
                      strategy.status === 'active'
                        ? 'bg-green-500 text-white'
                        : strategy.status === 'paused'
                        ? 'bg-gray-500 text-white'
                        : 'bg-red-500 text-white'
                    }`}
                  >
                    {strategy.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mb-3">
                  Type: {strategy.type} • Trades: {strategy.trades}
                </p>
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-xs text-gray-500">Profit/Loss</p>
                    <p
                      className={`text-lg font-semibold ${
                        strategy.profit >= 0 ? 'text-green-500' : 'text-red-500'
                      }`}
                    >
                      {strategy.profit >= 0 ? '+' : ''}${strategy.profit.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleStrategy(strategy.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    strategy.status === 'active'
                      ? 'bg-gray-500 hover:bg-gray-600'
                      : 'bg-green-500 hover:bg-green-600'
                  }`}
                >
                  {strategy.status === 'active' ? (
                    <PauseIcon className="h-5 w-5 text-white" />
                  ) : (
                    <PlayIcon className="h-5 w-5 text-white" />
                  )}
                </button>
                <button
                  onClick={() => deleteStrategy(strategy.id)}
                  className="p-2 bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
                >
                  <TrashIcon className="h-5 w-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-lg max-w-2xl w-full p-6">
            <h3 className="text-2xl font-bold text-white mb-6">
              Create New Strategy
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Strategy Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500"
                  placeholder="My Strategy"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Strategy Type
                </label>
                <select className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500">
                  <option>RSI</option>
                  <option>MACD</option>
                  <option>Martingale</option>
                  <option>EMA Crossover</option>
                  <option>Momentum</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Asset
                  </label>
                  <select className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500">
                    <option>EUR/USD</option>
                    <option>GBP/USD</option>
                    <option>BTC/USD</option>
                    <option>ETH/USD</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Trade Amount ($)
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500"
                    placeholder="10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Mode
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="mode"
                      value="demo"
                      defaultChecked
                      className="text-green-500"
                    />
                    <span className="text-white">Demo</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="mode"
                      value="live"
                      className="text-green-500"
                    />
                    <span className="text-white">Live</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                Create Strategy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
