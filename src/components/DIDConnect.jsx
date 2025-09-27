import React, { useState } from 'react';
import { Shield, CheckCircle, AlertCircle, Copy } from 'lucide-react';
import { useAccount } from 'wagmi';

export default function DIDConnect({ setUser }) {
  const { address, isConnected } = useAccount();
  const [didCreated, setDidCreated] = useState(false);
  const [didAddress, setDidAddress] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const createDID = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsCreating(true);
    
    // Simulate DID creation
    setTimeout(() => {
      const mockDID = `did:ethr:${address}`;
      setDidAddress(mockDID);
      setDidCreated(true);
      setIsCreating(false);
      
      // Update user state
      setUser({
        address,
        didAddress: mockDID,
        verified: true,
        createdAt: new Date().toISOString()
      });
    }, 2000);
  };

  const copyDID = () => {
    navigator.clipboard.writeText(didAddress);
    alert('DID copied to clipboard!');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Decentralized Identity</h2>
        <p className="text-gray-400">
          Verify your identity and establish ownership of your content with DID
        </p>
      </div>

      {/* Connection Status */}
      <div className="card-gradient rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className="text-white font-medium">
            Wallet {isConnected ? 'Connected' : 'Not Connected'}
          </span>
        </div>
        
        {isConnected && (
          <div className="bg-surface-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Connected Address</p>
                <p className="text-white font-mono">{address}</p>
              </div>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
          </div>
        )}
      </div>

      {/* DID Creation/Status */}
      <div className="card-gradient rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Shield className="w-6 h-6 text-primary-400" />
          <h3 className="text-xl font-semibold text-white">Your Decentralized Identity</h3>
        </div>

        {!didCreated ? (
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-500/20 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Shield className="w-8 h-8 text-primary-400" />
            </div>
            
            <h4 className="text-lg font-medium text-white mb-2">Create Your DID</h4>
            <p className="text-gray-400 mb-6">
              Establish a verifiable digital identity to protect and authenticate your AI-generated content
            </p>

            <div className="bg-surface-800 rounded-lg p-4 mb-6 text-left">
              <h5 className="text-white font-medium mb-2">Benefits of DID Verification:</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span>Prove ownership of your content</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span>Enable royalty tracking and distribution</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span>Build trust with content consumers</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span>Prevent unauthorized use of your videos</span>
                </li>
              </ul>
            </div>

            <button
              onClick={createDID}
              disabled={!isConnected || isCreating}
              className="bg-primary-500 hover:bg-primary-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-8 py-3 rounded-lg transition-colors flex items-center justify-center space-x-2 mx-auto"
            >
              {isCreating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating DID...</span>
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  <span>Create DID</span>
                </>
              )}
            </button>

            {!isConnected && (
              <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 text-yellow-400" />
                  <span className="text-yellow-400 text-sm">Please connect your wallet to create a DID</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <span className="text-green-400 font-medium">DID Created Successfully!</span>
            </div>

            <div className="bg-surface-800 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-400 mb-1">Your DID Address</p>
                  <p className="text-white font-mono text-sm break-all">{didAddress}</p>
                </div>
                <button
                  onClick={copyDID}
                  className="ml-3 p-2 bg-primary-500 hover:bg-primary-600 rounded-lg transition-colors"
                >
                  <Copy className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <h5 className="text-green-400 font-medium mb-2">Identity Verified</h5>
                <p className="text-sm text-gray-400">Your identity is now verified on the blockchain</p>
              </div>
              
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h5 className="text-blue-400 font-medium mb-2">Content Protection</h5>
                <p className="text-sm text-gray-400">All your videos will be linked to your DID</p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-400 mb-4">
                Your DID is now ready! You can start creating verified videos.
              </p>
              <div className="space-x-3">
                <button className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-2 rounded-lg transition-colors">
                  View Profile
                </button>
                <button className="bg-surface-800 hover:bg-surface-700 text-white px-6 py-2 rounded-lg transition-colors">
                  Manage Settings
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DID Information */}
      <div className="card-gradient rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">About Decentralized Identity</h3>
        <div className="prose prose-sm max-w-none">
          <p className="text-gray-400 mb-4">
            A Decentralized Identifier (DID) is a new type of identifier that enables verifiable, 
            self-sovereign digital identity. Your DID is:
          </p>
          <ul className="space-y-2 text-gray-400">
            <li>• <strong className="text-white">Decentralized:</strong> No central authority controls it</li>
            <li>• <strong className="text-white">Persistent:</strong> It never needs to change</li>
            <li>• <strong className="text-white">Cryptographically verifiable:</strong> Proof of ownership</li>
            <li>• <strong className="text-white">Resolvable:</strong> Can be looked up to get metadata</li>
          </ul>
        </div>
      </div>
    </div>
  );
}