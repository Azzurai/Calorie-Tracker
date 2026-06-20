import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { Flame, Utensils } from 'lucide-react';

export default function Dashboard({ profile, logs }) {
  const today = new Date().toLocaleDateString();
  const todayLogs = logs.filter(log => new Date(log.timestamp).toLocaleDateString() === today);
  
  const consumedCalories = todayLogs.reduce((sum, log) => sum + (Number(log.calories) || 0), 0);
  const remaining = Math.max(0, profile.dailyGoal - consumedCalories);
  const percentage = Math.min(100, Math.round((consumedCalories / profile.dailyGoal) * 100)) || 0;

  return (
    <div className="animate-fade-in flex flex-col gap-4">
      <div className="glass-card flex flex-col items-center">
        <h2 className="text-center text-gradient mb-2">Today's Summary</h2>
        <div style={{ width: '200px', margin: '10px auto' }}>
          <CircularProgressbar 
            value={percentage} 
            text={`${remaining} left`}
            styles={buildStyles({
              pathColor: 'var(--accent)',
              textColor: 'var(--text-primary)',
              trailColor: 'rgba(255,255,255,0.1)',
              textSize: '14px',
              pathTransitionDuration: 0.5,
            })}
          />
        </div>
        <div className="flex justify-between w-full mt-4 text-center">
          <div>
            <div className="text-text-secondary" style={{ fontSize: '0.85rem' }}>Goal</div>
            <div style={{ fontWeight: 600 }}>{profile.dailyGoal} kcal</div>
          </div>
          <div>
            <div className="text-text-secondary" style={{ fontSize: '0.85rem' }}>Consumed</div>
            <div style={{ fontWeight: 600, color: 'var(--accent)' }}>{consumedCalories} kcal</div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="flex items-center gap-2 m-0 mb-4">
          <Utensils size={18} style={{ color: 'var(--accent)' }}/> Today's Meals
        </h3>
        
        {todayLogs.length === 0 ? (
          <div className="glass-card text-center" style={{ color: 'var(--text-secondary)', padding: '2rem' }}>
            No meals logged today yet.
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {todayLogs.map(log => (
              <div key={log.id} className="glass-card flex justify-between items-center" style={{ padding: '1rem' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{log.foodName || 'Unknown Food'}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
                    {log.mealType}
                  </div>
                  {/* Macros if available */}
                  {(log.protein || log.carbs || log.fats) && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      P: {log.protein}g • C: {log.carbs}g • F: {log.fats}g
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  <Flame size={16} /> {log.calories}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
