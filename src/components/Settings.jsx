import React, { useState } from 'react';
import { Key, Save, AlertCircle } from 'lucide-react';

export default function Settings({ apiKey, setApiKey, onClearData }) {
  const [keyInput, setKeyInput] = useState(apiKey || '');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('geminiApiKey', keyInput);
    setApiKey(keyInput);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="animate-fade-in flex flex-col gap-4">
      <div className="glass-card">
        <h2 className="flex items-center gap-2 mb-4 m-0"><Key size={20} style={{ color: 'var(--accent)' }}/> API Configuration</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.4' }}>
          This app requires a Google Gemini API Key to analyze food images. The key is stored locally on your device.
        </p>
        <label>Gemini API Key</label>
        <input 
          type="password" 
          value={keyInput} 
          onChange={(e) => setKeyInput(e.target.value)} 
          placeholder="AIzaSy..."
        />
        
        <button className="btn" onClick={handleSave}>
          <Save size={18} /> {saved ? 'Saved!' : 'Save Key'}
        </button>
      </div>

      <div className="glass-card" style={{ border: '1px solid rgba(239, 68, 68, 0.3)' }}>
        <h2 className="flex items-center gap-2 mb-4 m-0" style={{ color: 'var(--danger)' }}><AlertCircle size={20}/> Danger Zone</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.4' }}>
          Clear all your profile data and logged meals. This cannot be undone.
        </p>
        <button className="btn btn-danger" onClick={() => {
          if (window.confirm("Are you sure you want to delete all your data?")) {
            onClearData();
          }
        }}>
          Reset App Data
        </button>
      </div>
    </div>
  );
}
