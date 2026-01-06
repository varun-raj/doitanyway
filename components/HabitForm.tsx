import React from 'react';
import { Trash2 } from 'lucide-react';
import { Habit, INTERVAL_OPTIONS, IntervalType } from '../types';

interface HabitFormProps {
  habit: Habit;
  onChange: (updatedHabit: Habit) => void;
  onDelete: (id: string) => void;
}

const COLORS = [
  '#000000', // Black
  '#ef4444', // Red
  '#f97316', // Orange
  '#eab308', // Yellow
  '#22c55e', // Green
  '#06b6d4', // Cyan
  '#3b82f6', // Blue
  '#a855f7', // Purple
  '#ec4899', // Pink
  '#64748b', // Slate
];

export const HabitForm: React.FC<HabitFormProps> = ({ habit, onChange, onDelete }) => {
  const handleIntervalChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newInterval = e.target.value as IntervalType;
    const defaultCount = INTERVAL_OPTIONS.find(opt => opt.value === newInterval)?.defaultCount;
    
    onChange({
      ...habit,
      interval: newInterval,
      customCount: newInterval === 'custom' ? (habit.customCount || 100) : defaultCount
    });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-4 animate-in fade-in slide-in-from-left-4 duration-300">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Habit Configuration</h3>
        <button 
          onClick={() => onDelete(habit.id)}
          className="text-red-400 hover:text-red-600 transition-colors p-1"
          title="Remove Habit"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Habit Name</label>
          <input
            type="text"
            value={habit.name}
            onChange={(e) => onChange({ ...habit, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm font-sans"
            placeholder="e.g. Read 10 pages"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Frequency</label>
            <select
              value={habit.interval}
              onChange={handleIntervalChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
            >
              {INTERVAL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {habit.interval === 'custom' && (
             <div>
             <label className="block text-xs font-medium text-gray-700 mb-1">Count</label>
             <input
               type="number"
               min="1"
               max="366"
               value={habit.customCount}
               onChange={(e) => onChange({ ...habit, customCount: parseInt(e.target.value) || 0 })}
               className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
             />
           </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">Color Accent</label>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((color) => (
              <button
                key={color}
                onClick={() => onChange({ ...habit, color })}
                className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${
                  habit.color === color ? 'border-gray-900 scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: color }}
                aria-label={`Select color ${color}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
