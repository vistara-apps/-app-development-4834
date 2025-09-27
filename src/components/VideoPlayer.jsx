import React from 'react';
import { X, Download, Share, Shield } from 'lucide-react';

export default function VideoPlayer({ video, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="card-gradient rounded-lg w-full max-w-4xl max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h3 className="text-xl font-semibold text-white">{video.title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="aspect-video bg-black rounded-lg mb-6 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <div className="w-16 h-16 bg-gray-700 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
              </div>
              <p>Video Player (Demo Mode)</p>
              <p className="text-sm">Duration: {video.duration}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-semibold text-white mb-3">Video Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Views:</span>
                  <span className="text-white">{video.views.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Usage Count:</span>
                  <span className="text-white">{video.usageCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Royalty Rate:</span>
                  <span className="text-green-400">{video.royaltyRate}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">DID Verified:</span>
                  <div className="flex items-center space-x-1">
                    {video.didVerified ? (
                      <>
                        <Shield className="w-4 h-4 text-green-400" />
                        <span className="text-green-400">Verified</span>
                      </>
                    ) : (
                      <span className="text-red-400">Not Verified</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-white mb-3">Creator Info</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Creator:</span>
                  <span className="text-white font-mono">{video.creator}</span>
                </div>
              </div>
              
              <div className="mt-6 space-y-3">
                <button className="w-full bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Download Video</span>
                </button>
                <button className="w-full bg-surface-800 hover:bg-surface-700 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                  <Share className="w-4 h-4" />
                  <span>Share Video</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}