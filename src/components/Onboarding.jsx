import React, { useState } from 'react';
import { calculateBMR, calculateTDEE, calculateGoal } from '../utils/calculations';
import { ArrowRight, Scale, Activity, User } from 'lucide-react';

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    gender: 'male',
    age: '',
    weight: '',
    height: '',
    activity: '1.2'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else handleComplete();
  };

  const handleComplete = () => {
    const bmr = calculateBMR(Number(formData.weight), Number(formData.height), Number(formData.age), formData.gender);
    const tdee = calculateTDEE(bmr, Number(formData.activity));
    const goal = Math.round(calculateGoal(tdee, 500)); // 500 calorie deficit for ~0.5kg/week loss

    const profileData = {
      ...formData,
      bmr,
      tdee,
      dailyGoal: goal
    };

    localStorage.setItem('healthProfile', JSON.stringify(profileData));
    onComplete(profileData);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] animate-fade-in">
      <div className="glass-card w-full">
        <h1 className="text-center text-gradient mb-6">Let's Get Started</h1>
        
        {step === 1 && (
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <User size={20} style={{ color: 'var(--accent)' }} />
              <h2 className="m-0">Basic Info</h2>
            </div>
            <label>Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            
            <label>Age (years)</label>
            <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="e.g. 25" />
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <Scale size={20} style={{ color: 'var(--accent)' }} />
              <h2 className="m-0">Measurements</h2>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Enter the reading from your OKOK International Scale.
            </p>
            <label>Weight (kg)</label>
            <input type="number" name="weight" value={formData.weight} onChange={handleChange} placeholder="e.g. 70" />
            
            <label>Height (cm)</label>
            <input type="number" name="height" value={formData.height} onChange={handleChange} placeholder="e.g. 175" />
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <Activity size={20} style={{ color: 'var(--accent)' }} />
              <h2 className="m-0">Activity Level</h2>
            </div>
            <label>How active are you?</label>
            <select name="activity" value={formData.activity} onChange={handleChange}>
              <option value="1.2">Sedentary (Little or no exercise)</option>
              <option value="1.375">Lightly active (Exercise 1-3 days/week)</option>
              <option value="1.55">Moderately active (Exercise 3-5 days/week)</option>
              <option value="1.725">Very active (Hard exercise 6-7 days/week)</option>
              <option value="1.9">Extra active (Very hard exercise & physical job)</option>
            </select>
          </div>
        )}

        <div className="mt-4 flex justify-between gap-4">
          {step > 1 && (
            <button className="btn btn-secondary" onClick={() => setStep(step - 1)}>Back</button>
          )}
          <button className="btn" onClick={handleNext}>
            {step === 3 ? 'Calculate Goal' : 'Next'} <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
