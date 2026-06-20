import React, { useState, useEffect } from 'react';
import { Home, Camera, Settings as SettingsIcon } from 'lucide-react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, collection, query, orderBy, onSnapshot, setDoc } from 'firebase/firestore';
import { auth, db } from './utils/firebase';

import Login from './components/Login';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import FoodLogger from './components/FoodLogger';
import Settings from './components/Settings';

export default function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [logs, setLogs] = useState([]);
  const [apiKey, setApiKey] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Keep API key local as it's sensitive
    const savedKey = localStorage.getItem('geminiApiKey');
    if (savedKey) setApiKey(savedKey);

    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        // Fetch profile
        try {
          const profileDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (profileDoc.exists()) {
            setProfile(profileDoc.data());
          } else {
            setProfile(null);
          }

          // Subscribe to logs
          const logsRef = collection(db, 'users', currentUser.uid, 'foodLogs');
          const q = query(logsRef, orderBy('timestamp', 'desc'));
          
          const unsubscribeLogs = onSnapshot(q, (snapshot) => {
            const fetchedLogs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setLogs(fetchedLogs);
            setIsLoaded(true);
          });

          return () => unsubscribeLogs();
        } catch (error) {
          console.error("Error fetching data:", error);
          setIsLoaded(true);
        }
      } else {
        setProfile(null);
        setLogs([]);
        setIsLoaded(true);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const handleCompleteOnboarding = async (profileData) => {
    if (user) {
      await setDoc(doc(db, 'users', user.uid), profileData);
      setProfile(profileData);
    }
  };

  const handleLogFood = async (log) => {
    if (user) {
      await setDoc(doc(db, 'users', user.uid, 'foodLogs', log.id), log);
      setActiveTab('home');
    }
  };

  const handleSignOut = () => {
    signOut(auth);
  };

  const handleClearData = async () => {
    // Clearing subcollections in Firestore from client is complex, so we just sign out
    if (window.confirm("To fully delete your cloud data, please delete the account from the Firebase console. Click OK to sign out locally.")) {
      signOut(auth);
    }
  };

  if (!isLoaded) {
    return <div className="flex flex-col items-center justify-center min-h-screen text-accent">Loading...</div>;
  }

  if (!user) {
    return <Login />;
  }

  if (!profile) {
    return <Onboarding onComplete={handleCompleteOnboarding} />;
  }

  return (
    <>
      <div className="main-content">
        <div className="flex justify-between items-center mb-6 mt-2">
          <h1 className="text-gradient m-0">My Health</h1>
          <button onClick={handleSignOut} className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>Sign Out</button>
        </div>
        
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
