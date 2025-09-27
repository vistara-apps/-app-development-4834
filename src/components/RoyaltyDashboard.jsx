import React, { useState } from 'react';
import { DollarSign, TrendingUp, Eye, Download } from 'lucide-react';

export default function RoyaltyDashboard() {
  const [timeframe, setTimeframe] = useState('30d');

  // Mock royalty data
  const stats = {
    totalEarnings: 0.0234,
    monthlyEarnings: 0.0089,
    totalViews: 2847,
    activeVideos: 8
  };

  const royaltyHistory = [
    {
      id: 1,
      videoTitle: 'AI-Generated Nature Scene',
      amount: 0.0032,
      timestamp: '2024-01-15T10:30:00Z',
      payer: '0x456...def',
      usageType: 'Download'
    },
    {
      id: 2,
      videoTitle: 'Futuristic City Flythrough',
      amount: 0.0018,
      timestamp: '2024-01-15T09:45:00Z',
      payer: '0x789...ghi',
      usageType: 'Stream'
    },
    {
      id: 3,
      videoTitle: 'Ocean Waves Meditation',
      amount: 0.0045,
      timestamp: '2024-01-14T16:20:00Z',
      payer: '0xabc...123',
      usageType: 'Commercial Use'
    },
    {
      id: 4,
      videoTitle: 'Digital Particle Effects',
      amount: 0.0012,
      timestamp: '2024-01-14T14:15:00Z',
      payer: '0xdef...456',
      usageType: 'Download'
    },
    {
      id: 5,
      videoTitle: 'Cosmic Journey',
      amount: 0.0067,
      timestamp: '2024-01-13T11:30:00Z',
      payer: '0x987...321',
      usageType: 'Commercial Use'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Royalty Dashboard</h2>
          <p className="text-gray-400">Track your earnings from video usage</p>
        </div>
        
        <select
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          className="bg-surface-800 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="1y">Last year</option>
        </select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card-gradient rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-400" />
            </div>
            <span className="text-green-400 text-sm font-medium">+12.5%</span>
          </div>
          <h3 className="text-2xl font-bold text-white">{stats.totalEarnings} ETH</h3>
          <p className="text-gray-400 text-sm">Total Earnings</p>
        </div>

        <div className="card-gradient rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary-400" />
            </div>
            <span className="text-green-400 text-sm font-medium">+8.3%</span>
          </div>
          <h3 className="text-2xl font-bold text-white">{stats.monthlyEarnings} ETH</h3>
          <p className="text-gray-400 text-sm">This Month</p>
        </div>

        <div className="card-gradient rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-accent-500/20 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-accent-400" />
            </div>
            <span className="text-green-400 text-sm font-medium">+15.7%</span>
          </div>
          <h3 className="text-2xl font-bold text-white">{stats.totalViews.toLocaleString()}</h3>
          <p className="text-gray-400 text-sm">Total Views</p>
        </div>

        <div className="card-gradient rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 6a2 2 0 012-2h6l2 2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
              </svg>
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white">{stats.activeVideos}</h3>
          <p className="text-gray-400 text-sm">Active Videos</p>
        </div>
      </div>

      {/* Earnings Chart Placeholder */}
      <div className="card-gradient rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Earnings Over Time</h3>
        <div className="h-64 bg-surface-800 rounded-lg flex items-center justify-center">
          <div className="text-center text-gray-400">
            <TrendingUp className="w-12 h-12 mx-auto mb-2" />
            <p>Earnings Chart</p>
            <p className="text-sm">Visual representation of earnings trends</p>
          </div>
        </div>
      </div>

      {/* Royalty History */}
      <div className="card-gradient rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Recent Royalty Payments</h3>
          <button className="text-accent-400 hover:text-accent-300 transition-colors flex items-center space-x-1">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left text-gray-400 text-sm font-medium pb-3">Video</th>
                <th className="text-left text-gray-400 text-sm font-medium pb-3">Amount</th>
                <th className="text-left text-gray-400 text-sm font-medium pb-3">Payer</th>
                <th className="text-left text-gray-400 text-sm font-medium pb-3">Type</th>
                <th className="text-left text-gray-400 text-sm font-medium pb-3">Date</th>
              </tr>
            </thead>
            <tbody className="space-y-2">
              {royaltyHistory.map((payment) => (
                <tr key={payment.id} className="border-b border-white/5">
                  <td className="py-4">
                    <div className="text-white font-medium">{payment.videoTitle}</div>
                  </td>
                  <td className="py-4">
                    <div className="text-green-400 font-medium">{payment.amount} ETH</div>
                  </td>
                  <td className="py-4">
                    <div className="text-gray-300 font-mono text-sm">{payment.payer}</div>
                  </td>
                  <td className="py-4">
                    <span className="px-2 py-1 bg-accent-500/20 text-accent-400 rounded text-xs">
                      {payment.usageType}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="text-gray-400 text-sm">
                      {new Date(payment.timestamp).toLocaleDateString()}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}