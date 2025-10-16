'use client';

import { useConnect } from 'wagmi';
import { 
  ChartBarIcon, 
  ShieldCheckIcon, 
  BoltIcon, 
  CpuChipIcon 
} from '@heroicons/react/24/outline';

export function Hero() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors[0]) {
      connect({ connector: connectors[0] });
    }
  };

  const features = [
    {
      icon: ChartBarIcon,
      title: 'Strategy Automation',
      description: 'Deploy and execute trading strategies 24/7 with precision',
    },
    {
      icon: ShieldCheckIcon,
      title: 'Risk Management',
      description: 'Protect your capital with automated risk controls',
    },
    {
      icon: BoltIcon,
      title: 'Real-time Analytics',
      description: 'Monitor performance with live dashboards and alerts',
    },
    {
      icon: CpuChipIcon,
      title: 'Backtesting Engine',
      description: 'Test strategies against historical data before going live',
    },
  ];

  return (
    <div className="py-20">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-white mb-6">
          Automated Trading Made Simple
        </h1>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Deploy sophisticated trading strategies on IQ Option with our powerful automation platform. Built on Abstract L2 for seamless user experience.
        </p>
        <button
          onClick={handleConnect}
          className="px-8 py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-lg font-semibold shadow-xl"
        >
          Get Started with Abstract Wallet
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
        {features.map((feature, index) => (
          <div
            key={index}
            className="p-6 bg-gray-900 border border-gray-800 rounded-lg hover:border-green-500 transition-colors"
          >
            <feature.icon className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 p-8 bg-gray-900 border border-gray-800 rounded-lg">
        <h2 className="text-2xl font-bold text-white mb-4">
          Why Choose IQOption AutoTrader?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-green-500 mb-2">
              Prebuilt Strategies
            </h3>
            <p className="text-gray-400 text-sm">
              Access popular strategies like Martingale, RSI, MACD, and more. Configure and deploy in minutes.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-green-500 mb-2">
              Abstract Global Wallet
            </h3>
            <p className="text-gray-400 text-sm">
              Sign up once with email, social accounts, or passkeys. Your wallet works across all Abstract apps.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-green-500 mb-2">
              Enterprise Scale
            </h3>
            <p className="text-gray-400 text-sm">
              Built on Abstract L2 with native account abstraction, designed to scale to 100M+ users.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
