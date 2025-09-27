import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Video, Plus, DollarSign, Shield, Home, User } from 'lucide-react';

export default function AppShell({ children, activeView, setActiveView, user, setUser }) {
  const navItems = [
    { id: 'library', icon: Home, label: 'Library' },
    { id: 'create', icon: Plus, label: 'Create' },
    { id: 'royalties', icon: DollarSign, label: 'Royalties' },
    { id: 'did', icon: Shield, label: 'DID' },
  ];

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="card-gradient border-b border-white/10 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
              <Video className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">Vidua</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {user && (
              <div className="flex items-center space-x-2 text-white">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <Shield className="w-3 h-3" />
                </div>
                <span className="text-sm">DID Verified</span>
              </div>
            )}
            <ConnectButton />
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <nav className="w-64 card-gradient border-r border-white/10 p-4 hidden md:block">
          <div className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    activeView === item.id
                      ? 'bg-primary-500 text-white'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 card-gradient border-t border-white/10 p-2 z-50">
          <div className="flex justify-around">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                    activeView === item.id
                      ? 'text-primary-400'
                      : 'text-gray-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs mt-1">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-4 pb-20 md:pb-4">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}