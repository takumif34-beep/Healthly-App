'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface CheckIn {
  date: string;
  pain: number;
  mobility: number;
  mood: number;
  notes: string;
}

function CheckInPage() {
  const router = useRouter();
  const [pain, setPain] = useState(5);
  const [mobility, setMobility] = useState(5);
  const [mood, setMood] = useState(5);
  const [notes, setNotes] = useState('');
  const [history, setHistory] = useState<CheckIn[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('checkInHistory');
    if (stored) {
      setHistory(JSON.parse(stored));
    }
  }, []);

  const handleSave = () => {
    const today = new Date().toISOString().split('T')[0];
    const newCheckIn: CheckIn = {
      date: today,
      pain,
      mobility,
      mood,
      notes,
    };

    const existingIndex = history.findIndex((c) => c.date === today);
    let newHistory: CheckIn[];
    
    if (existingIndex >= 0) {
      newHistory = [...history];
      newHistory[existingIndex] = newCheckIn;
    } else {
      newHistory = [newCheckIn, ...history].slice(0, 30);
    }

    setHistory(newHistory);
    localStorage.setItem('checkInHistory', JSON.stringify(newHistory));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const getLabel = (p0: string, value: number) => {
    if (value <= 2) return 'Very Low';
    if (value <= 4) return 'Low';
    if (value <= 6) return 'Moderate';
    if (value <= 8) return 'High';
    return 'Very High';
  };

  const getMoodLabel = (value: number) => {
    if (value <= 2) return 'Poor';
    if (value <= 4) return 'Fair';
    if (value <= 6) return 'Good';
    if (value <= 8) return 'Very Good';
    return 'Excellent';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            {/* You can add an icon/avatar here if wanted */}
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Daily Check-in</h1>
            <p className="text-gray-600">Track your wellness journey</p>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="space-y-8 mb-8">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-lg font-semibold text-gray-900">Pain Level</label>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={pain}
                onChange={(e) => setPain(Number(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0 - No pain</span>
                <span>10 - Severe</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-lg font-semibold text-gray-900">Mobility</label>
                <span className="text-emerald-600 font-bold">{mobility} - {getLabel('mobility', mobility)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={mobility}
                onChange={(e) => setMobility(Number(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0 - Very limited</span>
                <span>10 - Excellent</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-lg font-semibold text-gray-900">Mood</label>
                <span className="text-emerald-600 font-bold">{mood} - {getLabel('mood', mood)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={mood}
                onChange={(e) => setMood(Number(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0 - Very low</span>
                <span>10 - Great</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckInPage;