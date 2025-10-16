'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { date: 'Jan 1', profit: 0 },
  { date: 'Jan 5', profit: 120 },
  { date: 'Jan 10', profit: 280 },
  { date: 'Jan 15', profit: 450 },
  { date: 'Jan 20', profit: 680 },
  { date: 'Jan 25', profit: 920 },
  { date: 'Jan 30', profit: 1234 },
];

export function PerformanceChart() {
  return (
    <div className="p-6 bg-gray-900 border border-gray-800 rounded-lg">
      <h3 className="text-xl font-bold text-white mb-6">Performance Overview</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="date" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1F2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Line
            type="monotone"
            dataKey="profit"
            stroke="#10B981"
            strokeWidth={2}
            dot={{ fill: '#10B981', r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
