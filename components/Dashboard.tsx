'use client';

import { useState } from 'react';
import { StrategyList } from './StrategyList';
import { PerformanceChart } from './PerformanceChart';
import { IQOptionSettings } from './IQOptionSettings';
import { ActiveTrades } from './ActiveTrades';
import { 
  ChartBarIcon, 
  Cog6ToothIcon, 
  RocketLaunchIcon,
  ClockIcon 
} from '@heroicons/react/24/outline';

type Tab = 'overview' | 'strategies' | 'trades' | 'settings';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const tabs = [
    { id: 'overview' as Tab, label: 'Overview', icon: ChartBarIcon },
    { id: 'strategies' as Tab, label: 'Strategies', icon: RocketLaunchIcon },
    { id: 'trades' as Tab, label: 'Active Trades', icon: ClockIcon },
    { id: 'settings' as Tab, label: 'IQ Option', icon: Cog6ToothIcon },
  ];

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Trading Dashboard</h1>
        <p className="text-gray-400">Manage your automated trading strategies</p>
      </div>

      <div className="border-b border-gray-800 mb-8">
        <nav className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-green-500 text-green-500'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="space-y-8">
        {activeTab === 'overview' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-gray-900 border border-gray-800 rounded-lg">
                <p className="text-gray-400 text-sm mb-2">Total Profit/Loss</p>
                <p className="text-3xl font-bold text-green-500">+$1,234.56</p>
                <p className="text-sm text-gray-500 mt-2">+12.3% this month</p>
              </div>
              <div className="p-6 bg-gray-900 border border-gray-800 rounded-lg">
                <p className="text-gray-400 text-sm mb-2">Active Strategies</p>
                <p className="text-3xl font-bold text-white">3</p>
                <p className="text-sm text-gray-500 mt-2">2 live, 1 demo</p>
              </div>
              <div className="p-6 bg-gray-900 border border-gray-800 rounded-lg">
                <p className="text-gray-400 text-sm mb-2">Win Rate</p>
                <p className="text-3xl font-bold text-blue-500">68.5%</p>
                <p className="text-sm text-gray-500 mt-2">Last 100 trades</p>
              </div>
            </div>
            <PerformanceChart />
            <ActiveTrades />
          </>
        )}

        {activeTab === 'strategies' && <StrategyList />}
        {activeTab === 'trades' && <ActiveTrades />}
        {activeTab === 'settings' && <IQOptionSettings />}
      </div>
    </div>
  );
}
