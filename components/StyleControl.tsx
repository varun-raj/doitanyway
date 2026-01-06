import React, { useState, useRef, useEffect } from 'react';
import { Settings } from 'lucide-react';
import { TextStyle, FontFamily } from '../types';

interface StyleControlProps {
  label: string;
  value: TextStyle;
  onChange: (val: TextStyle) => void;
  defaultColor?: string;
}

const COLORS = [
  '#000000', // Black
  '#374151', // Gray 700
  '#ef4444', // Red
  '#f97316', // Orange
  '#eab308', // Yellow
  '#22c55e', // Green
  '#06b6d4', // Cyan
  '#3b82f6', // Blue
  '#4f46e5', // Indigo
  '#a855f7', // Purple
  '#ec4899', // Pink
];

const SIZES = [
  { label: 'Small', value: 'text-2xl' },
  { label: 'Medium', value: 'text-4xl' },
  { label: 'Large', value: 'text-5xl' },
  { label: 'X-Large', value: 'text-6xl' },
  { label: 'Huge', value: 'text-8xl' },
];

const FONT_FAMILIES: { label: string; value: FontFamily }[] = [
  { label: 'Caveat (Default)', value: 'font-hand' },
  { label: 'Indie Flower', value: 'font-indie' },
  { label: 'Dancing Script', value: 'font-dancing' },
  { label: 'Patrick Hand', value: 'font-patrick' },
  { label: 'Inter (Sans)', value: 'font-sans' },
  { label: 'Playfair (Serif)', value: 'font-serif' },
];

export const StyleControl: React.FC<StyleControlProps> = ({ label, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={popoverRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-2 rounded-md transition-colors ${
          isOpen ? 'text-indigo-600 bg-indigo-50' : 'text-gray-400 hover:text-indigo-600 hover:bg-indigo-50'
        }`}
        title={`Customize ${label} style`}
      >
        <Settings size={16} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 p-4 z-50 animate-in fade-in zoom-in-95 duration-200">
          <h4 className="text-xs font-bold text-gray-400 uppercase mb-3 flex items-center gap-2">
            <Settings size={12} /> {label} Style
          </h4>

          <div className="space-y-4">
            {/* Font Family */}
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1 block">Font Family</label>
              <select
                value={value.fontFamily}
                onChange={(e) => onChange({ ...value, fontFamily: e.target.value as FontFamily })}
                className="w-full text-xs border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 py-1.5"
              >
                {FONT_FAMILIES.map((font) => (
                  <option key={font.value} value={font.value}>
                    {font.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Size */}
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1 block">Size</label>
              <select
                value={value.fontSize}
                onChange={(e) => onChange({ ...value, fontSize: e.target.value })}
                className="w-full text-xs border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 py-1.5"
              >
                {SIZES.map(s => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            {/* Color */}
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1 block">Color</label>
              <div className="flex flex-wrap gap-2">
                {COLORS.map(c => (
                  <button
                    key={c}
                    onClick={() => onChange({ ...value, color: c })}
                    className={`w-6 h-6 rounded-full border-2 transition-transform ${
                      value.color === c ? 'border-gray-900 scale-110' : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};