import React, { useState } from 'react';
import { Search, Filter, Play, Download, Share, Eye } from 'lucide-react';
import VideoPlayer from './VideoPlayer';

export default function VideoLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Mock video data
  const videos = [
    {
      id: 1,
      title: 'AI-Generated Nature Scene',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',
      duration: '0:30',
      views: 1234,
      creator: '0x123...abc',
      didVerified: true,
      royaltyRate: 5,
      usageCount: 45
    },
    {
      id: 2,
      title: 'Futuristic City Flythrough',
      thumbnail: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=300&h=200&fit=crop',
      duration: '0:45',
      views: 890,
      creator: '0x456...def',
      didVerified: true,
      royaltyRate: 3,
      usageCount: 23
    },
    {
      id: 3,
      title: 'Abstract Art Animation',
      thumbnail: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=200&fit=crop',
      duration: '0:20',
      views: 567,
      creator: '0x789...ghi',
      didVerified: false,
      royaltyRate: 7,
      usageCount: 12
    },
    {
      id: 4,
      title: 'Ocean Waves Meditation',
      thumbnail: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=300&h=200&fit=crop',
      duration: '1:00',
      views: 2156,
      creator: '0xabc...123',
      didVerified: true,
      royaltyRate: 2,
      usageCount: 78
    },
    {
      id: 5,
      title: 'Digital Particle Effects',
      thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop',
      duration: '0:15',
      views: 445,
      creator: '0xdef...456',
      didVerified: true,
      royaltyRate: 4,
      usageCount: 9
    },
    {
      id: 6,
      title: 'Cosmic Journey',
      thumbnail: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=300&h=200&fit=crop',
      duration: '0:35',
      views: 1789,
      creator: '0x987...321',
      didVerified: true,
      royaltyRate: 6,
      usageCount: 34
    }
  ];

  const filteredVideos = videos.filter(video =>
    video.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Video Library</h2>
          <p className="text-gray-400">Discover AI-generated videos from creators worldwide</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search videos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-surface-800 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 w-64"
            />
          </div>
          <button className="p-2 bg-surface-800 border border-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredVideos.map((video) => (
          <div key={video.id} className="card-gradient rounded-lg overflow-hidden video-card">
            <div className="relative group cursor-pointer" onClick={() => setSelectedVideo(video)}>
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Play className="w-12 h-12 text-white" />
              </div>
              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                {video.duration}
              </div>
              {video.didVerified && (
                <div className="absolute top-2 left-2 bg-green-500 rounded-full p-1">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
            
            <div className="p-4">
              <h3 className="text-white font-semibold mb-2 line-clamp-2">{video.title}</h3>
              <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
                <div className="flex items-center space-x-1">
                  <Eye className="w-3 h-3" />
                  <span>{video.views.toLocaleString()}</span>
                </div>
                <span className="text-green-400">{video.royaltyRate}% royalty</span>
              </div>
              <div className="text-xs text-gray-500 mb-3">
                Creator: {video.creator}
              </div>
              
              <div className="flex items-center justify-between">
                <button className="text-accent-400 hover:text-accent-300 transition-colors">
                  <Download className="w-4 h-4" />
                </button>
                <button className="text-accent-400 hover:text-accent-300 transition-colors">
                  <Share className="w-4 h-4" />
                </button>
                <span className="text-xs text-gray-500">{video.usageCount} uses</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Video Player Modal */}
      {selectedVideo && (
        <VideoPlayer
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </div>
  );
}