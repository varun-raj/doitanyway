import React from 'react';
import { Habit, TextStyle } from '../types';

interface PosterGridProps {
  habit: Habit;
  headingStyle: TextStyle;
}

export const PosterGrid: React.FC<PosterGridProps> = ({ habit, headingStyle }) => {
  const getCount = () => {
    switch (habit.interval) {
      case 'daily': return 365;
      case 'weekly': return 52;
      case 'monthly': return 12;
      case 'bimonthly': return 6;
      case 'quarterly': return 4;
      case 'yearly': return 1;
      case 'custom': return habit.customCount || 10;
      default: return 30;
    }
  };

  const count = getCount();
  const boxes = Array.from({ length: count }, (_, i) => i);

  // Dynamic sizing and grid layout based on count to ensure "finished" look
  let containerClass = "flex flex-wrap gap-3";
  let boxClass = "w-10 h-10 border-2 border-gray-800 rounded-sm";
  let gridStyle: React.CSSProperties = {};

  if (count === 52) { 
    // Weekly: 13 columns x 4 rows
    containerClass = "grid gap-3";
    gridStyle = { gridTemplateColumns: 'repeat(13, 1fr)' };
    boxClass = "w-full aspect-square border-2 border-gray-800 rounded-sm";
  } else if (count === 12) {
    // Monthly: 6 columns x 2 rows
    containerClass = "grid gap-6";
    gridStyle = { gridTemplateColumns: 'repeat(6, 1fr)' };
    boxClass = "w-full aspect-square border-2 border-gray-800 rounded-md";
  } else if (count === 6) {
    // Bi-Monthly: 6 columns x 1 row
    containerClass = "grid gap-6";
    gridStyle = { gridTemplateColumns: 'repeat(6, 1fr)' };
    boxClass = "w-full aspect-square border-2 border-gray-800 rounded-md";
  } else if (count === 4) {
    // Quarterly: 4 columns x 1 row
    containerClass = "grid gap-8";
    gridStyle = { gridTemplateColumns: 'repeat(4, 1fr)' };
    boxClass = "w-full aspect-square border-2 border-gray-800 rounded-lg";
  } else if (count === 1) {
    // Yearly
    containerClass = "flex justify-center";
    boxClass = "w-32 h-32 border-4 border-gray-800 rounded-xl";
  } else if (count > 100) {
    // Daily (365) or large custom
    // Use flex but with tight packing
    containerClass = "flex flex-wrap gap-x-1.5 gap-y-1.5 justify-start";
    // Changed rounded-full to rounded-[1px] for square look
    boxClass = "w-5 h-5 border border-gray-600 rounded-[1px]";
  } else {
    // Default / Custom small
    containerClass = "flex flex-wrap gap-3";
    boxClass = "w-12 h-12 border-2 border-gray-800 rounded-sm";
  }

  return (
    <div className="w-full mb-10 break-inside-avoid">
      <div className="flex justify-between items-end mb-4 border-b-2 border-dashed border-gray-300 pb-2">
        <h2 
          className={`font-bold tracking-wide leading-none ${headingStyle.fontFamily} ${headingStyle.fontSize}`}
          style={{ color: headingStyle.color }}
        >
          {habit.name || "Untitled Habit"}
        </h2>
      </div>
      
      <div className={containerClass} style={gridStyle}>
        {boxes.map((i) => (
          <div 
            key={i} 
            className={`${boxClass} relative`}
            style={{ borderColor: habit.color }}
          />
        ))}
      </div>
    </div>
  );
};