import React, { useState, useRef } from 'react';
import { Camera, Upload, Loader, Check, AlertCircle } from 'lucide-react';
import { analyzeFoodImage } from '../utils/ai';

export default function FoodLogger({ onLog, apiKey }) {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [mealType, setMealType] = useState('lunch');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        setResult(null);
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    if (!apiKey) {
      setError('Please configure your Gemini API Key in Settings first.');
      return;
    }
    setAnalyzing(true);
    setError('');
    
    try {
      const mimeType = image.split(';')[0].split(':')[1];
      const base64Data = image.split(',')[1];
      
      const data = await analyzeFoodImage(base64Data, mimeType, apiKey);
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSave = () => {
    if (!result) return;
    onLog({
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      mealType,
      ...result
    });
    // reset for next log
    setImage(null);
    setResult(null);
  };

  const handleCancel = () => {
    setImage(null);
    setResult(null);
    setError('');
  };

  return (
    <div className="animate-fade-in flex flex-col gap-4">
      <div className="glass-card">
        <h2 className="mb-4">Log Food</h2>
        
        {!image ? (
          <div className="flex flex-col gap-4">
            <input 
              type="file" 
              accept="image/*" 
              capture="environment" 
              onChange={handleFileChange} 
              ref={fileInputRef} 
              style={{ display: 'none' }}
            />
            <button className="btn" onClick={() => fileInputRef.current.click()}>
              <Camera size={20} /> Take Photo or Upload
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4 items-center">
            <img 
              src={image} 
              alt="Food preview" 
              style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '12px' }} 
            />
            
            {error && (
              <div className="w-full" style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.2)', fontSize: '0.9rem' }}>
                <div className="flex items-center gap-2"><AlertCircle size={16}/> {error}</div>
              </div>
            )}

            {!result && !analyzing && (
              <div className="flex gap-2 w-full mt-2">
                <button className="btn btn-secondary flex-1" onClick={handleCancel}>Cancel</button>
                <button className="btn flex-1" onClick={handleAnalyze}>
                  <Upload size={18} /> Analyze
                </button>
              </div>
            )}

            {analyzing && (
              <div className="flex flex-col items-center gap-2 text-accent my-4">
                <Loader className="animate-spin" size={24} />
                <span>Analyzing your meal...</span>
              </div>
            )}

            {result && (
              <div className="w-full animate-fade-in flex flex-col gap-3">
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                  <h3 className="m-0 mb-2 text-accent">{result.foodName || 'Food Detected'}</h3>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-text-secondary">Calories:</span>
                    <span className="font-bold">{result.calories} kcal</span>
                  </div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-text-secondary">Protein:</span>
                    <span>{result.protein}g</span>
                  </div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-text-secondary">Carbs:</span>
                    <span>{result.carbs}g</span>
                  </div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-text-secondary">Fats:</span>
                    <span>{result.fats}g</span>
                  </div>
                </div>

                <label className="mt-2">Meal Type</label>
                <select value={mealType} onChange={(e) => setMealType(e.target.value)}>
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="dinner">Dinner</option>
                  <option value="snack">Snack</option>
                </select>

                <div className="flex gap-2 w-full mt-2">
                  <button className="btn btn-secondary flex-1" onClick={handleCancel}>Cancel</button>
                  <button className="btn flex-1" onClick={handleSave}>
                    <Check size={18} /> Save Log
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
