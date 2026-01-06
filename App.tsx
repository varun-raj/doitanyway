import React, { useState, useEffect } from 'react';
import { Plus, Printer, RotateCcw, Save } from 'lucide-react';
import { Habit, AppState, PAPER_DIMENSIONS, PaperSize } from './types';
import { HabitForm } from './components/HabitForm';
import { Poster } from './components/Poster';
import { StyleControl } from './components/StyleControl';

// Unique ID generator
const generateId = () => Math.random().toString(36).substring(2, 9);

const INITIAL_HABIT: Habit = {
  id: 'default-1',
  name: 'Morning Meditation',
  interval: 'daily',
  color: '#3b82f6',
  customCount: 365
};

const INITIAL_STATE: AppState = {
  username: '',
  habits: [INITIAL_HABIT],
  captionStyle: {
    fontSize: 'text-3xl',
    color: '#4f46e5',
    fontFamily: 'font-hand'
  },
  headingStyle: {
    fontSize: 'text-4xl',
    color: '#000000',
    fontFamily: 'font-hand'
  },
  paperSize: 'A4'
};

const MAX_HABITS = 3;

export default function App() {
  // Lazy load state from localStorage
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('do-it-anyway-storage');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Merge with initial state to ensure new style fields exist if loading old data
        return { ...INITIAL_STATE, ...parsed };
      } catch (e) {
        console.error("Failed to parse local storage", e);
      }
    }
    return INITIAL_STATE;
  });

  const [hasSaved, setHasSaved] = useState(false);

  // Save to local storage whenever state changes
  useEffect(() => {
    localStorage.setItem('do-it-anyway-storage', JSON.stringify(state));
    setHasSaved(true);
    const timer = setTimeout(() => setHasSaved(false), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const addHabit = () => {
    if (state.habits.length >= MAX_HABITS) return;
    const newHabit: Habit = {
      id: generateId(),
      name: 'New Habit',
      interval: 'monthly',
      color: '#000000',
      customCount: 12
    };
    setState(prev => ({ ...prev, habits: [...prev.habits, newHabit] }));
  };

  const updateHabit = (updatedHabit: Habit) => {
    setState(prev => ({
      ...prev,
      habits: prev.habits.map(h => h.id === updatedHabit.id ? updatedHabit : h)
    }));
  };

  const deleteHabit = (id: string) => {
    setState(prev => ({
      ...prev,
      habits: prev.habits.filter(h => h.id !== id)
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all data?")) {
      setState(INITIAL_STATE);
    }
  };

  return (
    <div className="flex h-screen w-full bg-gray-100 font-sans overflow-hidden">
      
      {/* Sidebar - Configuration */}
      <aside className="w-96 bg-white border-r border-gray-200 flex flex-col h-full shadow-lg z-20 no-print overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <span className="bg-indigo-600 text-white rounded p-1">
              <Save size={16} /> 
            </span>
            Config
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Customize your tracker. Changes save automatically.
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* User Section */}
          <section>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Poster Caption</h3>
              <StyleControl 
                label="Caption" 
                value={state.captionStyle} 
                onChange={(newStyle) => setState(prev => ({ ...prev, captionStyle: newStyle }))} 
              />
            </div>
            <div className="space-y-1">
              <input
                type="text"
                value={state.username}
                onChange={(e) => setState(prev => ({ ...prev, username: e.target.value }))}
                placeholder="e.g. 2025 Goals"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
              />
            </div>
          </section>

           {/* Global Styles Section */}
           <section>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Global Styles</h3>
            </div>
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Habit Titles</span>
                <StyleControl 
                  label="Habit Title" 
                  value={state.headingStyle} 
                  onChange={(newStyle) => setState(prev => ({ ...prev, headingStyle: newStyle }))} 
                />
              </div>

              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <label className="text-xs font-medium text-gray-700 mb-2 block">Paper Size</label>
                <select 
                  value={state.paperSize}
                  onChange={(e) => setState(prev => ({ ...prev, paperSize: e.target.value as PaperSize }))}
                  className="w-full text-sm border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 py-2 px-3"
                >
                  {Object.keys(PAPER_DIMENSIONS).map((key) => (
                    <option key={key} value={key}>
                      {PAPER_DIMENSIONS[key as PaperSize].label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Habits Section */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Habits ({state.habits.length}/{MAX_HABITS})
              </h3>
              {state.habits.length < MAX_HABITS && (
                <button
                  onClick={addHabit}
                  className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-2 py-1 rounded-md transition-colors"
                >
                  <Plus size={14} /> Add Habit
                </button>
              )}
            </div>
            
            <div className="space-y-4">
              {state.habits.map(habit => (
                <HabitForm
                  key={habit.id}
                  habit={habit}
                  onChange={updateHabit}
                  onDelete={deleteHabit}
                />
              ))}
              
              {state.habits.length === 0 && (
                 <div className="text-center p-8 border-2 border-dashed border-gray-200 rounded-lg text-gray-400 text-sm">
                   No habits added. Click "Add Habit" to start.
                 </div>
              )}
            </div>
          </section>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-200 bg-gray-50 space-y-3">
          <button
            onClick={handlePrint}
            className="w-full flex justify-center items-center gap-2 bg-gray-900 hover:bg-black text-white py-3 rounded-lg font-medium transition-all shadow-md active:scale-95"
          >
            <Printer size={18} /> Print Poster
          </button>
          
          <div className="flex justify-between items-center px-1">
             <button 
               onClick={handleReset}
               className="text-xs text-gray-500 hover:text-red-500 flex items-center gap-1 transition-colors"
             >
               <RotateCcw size={12} /> Reset Data
             </button>
             {hasSaved && (
               <span className="text-xs text-green-600 font-medium animate-pulse">
                 Saved locally
               </span>
             )}
          </div>
        </div>
      </aside>

      {/* Main Content - Preview */}
      <main className="flex-1 bg-gray-200/50 overflow-auto p-8 lg:p-12 flex justify-center items-start print-area">
        <div className="scale-[0.85] lg:scale-100 origin-top transition-transform">
          <Poster 
            username={state.username} 
            habits={state.habits} 
            captionStyle={state.captionStyle}
            headingStyle={state.headingStyle}
            paperSize={state.paperSize}
          />
        </div>
      </main>

    </div>
  );
}