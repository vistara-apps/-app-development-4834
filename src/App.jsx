import React, { useState } from 'react';
import AppShell from './components/AppShell';
import VideoCreationFlow from './components/VideoCreationFlow';
import VideoLibrary from './components/VideoLibrary';
import RoyaltyDashboard from './components/RoyaltyDashboard';
import DIDConnect from './components/DIDConnect';

export default function App() {
  const [activeView, setActiveView] = useState('library');
  const [user, setUser] = useState(null);

  return (
    <div className="min-h-screen gradient-bg">
      <AppShell 
        activeView={activeView} 
        setActiveView={setActiveView}
        user={user}
        setUser={setUser}
      >
        {activeView === 'library' && <VideoLibrary />}
        {activeView === 'create' && <VideoCreationFlow />}
        {activeView === 'royalties' && <RoyaltyDashboard />}
        {activeView === 'did' && <DIDConnect setUser={setUser} />}
      </AppShell>
    </div>
  );
}