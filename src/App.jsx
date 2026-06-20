import React, { useState, useEffect } from 'react';
import { Home, Camera, Settings as SettingsIcon } from 'lucide-react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import FoodLogger from './components/FoodLogger';
import Settings from './components/Settings';

export default function App() {
  const [profile, setProfile] = useState(null);
  const [logs, setLogs] = useState([]);
  const [apiKey, setApiKey] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedProfile = localStorage.getItem('healthProfile');
    if (savedProfile) setProfile(JSON.parse(savedProfile));

    const savedLogs = localStorage.getItem('foodLogs');
    if (savedLogs) setLogs(JSON.parse(savedLogs));

    const savedKey = localStorage.getItem('geminiApiKey');
    if (savedKey) setApiKey(savedKey);

    setIsLoaded(true);
  }, []);

  const handleLogFood = (log) => {
    const newLogs = [log, ...logs]; // newest first
    setLogs(newLogs);
    localStorage.setItem('foodLogs', JSON.stringify(newLogs));
    setActiveTab('home');
  };

  const handleClearData = () => {
    localStorage.clear();
    setProfile(null);
    setLogs([]);
    setApiKey('');
    setActiveTab('home');
  };

  if (!isLoaded) return null;

  if (!profile) {
    return <Onboarding onComplete={setProfile} />;
  }

  return (
    <>
      <div className="main-content">
        <h1 className="text-center text-gradient mb-6 m-0 mt-2">My Health</h1>
        
        {activeTab === 'home' && <Dashboard profile={profile} logs={logs} />}
        {activeTab === 'log' && <FoodLogger onLog={handleLogFood} apiKey={apiKey} />}
        {activeTab === 'settings' && <Settings apiKey={apiKey} setApiKey={setApiKey} onClearData={handleClearData} />}
      </div>

      <nav className="nav-bar">
        <button className={`nav-btn ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
          <Home size={24} />
          <span>Home</span>
        </button>
        <button className={`nav-btn ${activeTab === 'log' ? 'active' : ''}`} onClick={() => setActiveTab('log')}>
          <Camera size={24} />
          <span>Log</span>
        </button>
        <button className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
          <SettingsIcon size={24} />
          <span>Settings</span>
        </button>
      </nav>
    </>
  );
}
