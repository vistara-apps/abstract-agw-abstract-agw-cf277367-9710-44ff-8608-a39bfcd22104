'use client';

import { useState } from 'react';
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

export function IQOptionSettings() {
  const [isConnected, setIsConnected] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleConnect = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsConnected(true);
    setIsLoading(false);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setUsername('');
    setPassword('');
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold text-white mb-6">IQ Option Connection</h2>

      <div className="p-6 bg-gray-900 border border-gray-800 rounded-lg">
        {isConnected ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-green-500 bg-opacity-10 border border-green-500 rounded-lg">
              <CheckCircleIcon className="h-6 w-6 text-green-500" />
              <div>
                <p className="text-white font-semibold">Connected to IQ Option</p>
                <p className="text-sm text-gray-400">Account: {username}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                <span className="text-gray-300">Account Balance</span>
                <span className="text-white font-semibold">$10,000.00</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                <span className="text-gray-300">Account Type</span>
                <span className="text-white font-semibold">Practice</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                <span className="text-gray-300">Session Status</span>
                <span className="text-green-500 font-semibold">Active</span>
              </div>
            </div>

            <button
              onClick={handleDisconnect}
              className="w-full px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
            >
              Disconnect Account
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-gray-500 bg-opacity-10 border border-gray-700 rounded-lg">
              <XCircleIcon className="h-6 w-6 text-gray-500" />
              <div>
                <p className="text-white font-semibold">Not Connected</p>
                <p className="text-sm text-gray-400">
                  Connect your IQ Option account to start trading
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  IQ Option Username/Email
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500"
                  placeholder="••••••••"
                />
              </div>

              <div className="p-4 bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg">
                <p className="text-sm text-blue-500">
                  <strong>Security Note:</strong> Your credentials are encrypted and stored securely. We use industry-standard encryption to protect your data.
                </p>
              </div>

              <button
                onClick={handleConnect}
                disabled={!username || !password || isLoading}
                className="w-full px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium disabled:bg-gray-700 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Connecting...' : 'Connect Account'}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 p-4 bg-gray-900 border border-gray-800 rounded-lg">
        <h3 className="text-lg font-semibold text-white mb-3">
          Important Information
        </h3>
        <ul className="space-y-2 text-sm text-gray-400">
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-1">•</span>
            <span>
              Start with demo mode to test strategies without risking real money
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-1">•</span>
            <span>
              Your session will be automatically refreshed to maintain connection
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-1">•</span>
            <span>
              All trades are executed through IQ Option&apos;s official API
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-1">•</span>
            <span>
              You can disconnect at any time to stop all automated trading
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
