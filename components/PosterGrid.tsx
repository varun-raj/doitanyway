import React from 'react';
import { Habit, TextStyle } from '../types';

interface PosterGridProps {
  habit: Habit;
  headingStyle: TextStyle;
  availableWidth: number;
  availableHeight: number;
}

export const PosterGrid: React.FC<PosterGridProps> = ({ habit, headingStyle, availableWidth, availableHeight }) => {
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
  
  // Calculate box size and grid layout based on count and available space
  const MAX_BOX_SIZE = 30; // Maximum box size in pixels
  let containerClass = "grid";
  let boxClass = "";
  let gridStyle: React.CSSProperties = {};
  let boxSize = 0;
  let gap = 4;
  let cols = 0;
  let rows = 0;

  if (count === 52) { 
    // Weekly: 13 columns x 4 rows
    rows = 4;
    cols = 13;
    const totalGapHeight = gap * (rows - 1);
    const totalGapWidth = gap * (cols - 1);
    const boxHeight = Math.floor((availableHeight - totalGapHeight) / rows);
    const boxWidth = Math.floor((availableWidth - totalGapWidth) / cols);
    boxSize = Math.min(boxHeight, boxWidth, MAX_BOX_SIZE);
    gridStyle = { 
      gridTemplateColumns: `repeat(${cols}, ${boxSize}px)`,
      gridTemplateRows: `repeat(${rows}, ${boxSize}px)`,
      gap: `${gap}px`,
      flex: '1 1 0',
      minHeight: 0,
      justifyContent: 'center'
    };
    boxClass = "border-2 border-gray-800 rounded-sm";
  } else if (count === 12) {
    // Monthly: 6 columns x 2 rows
    rows = 2;
    cols = 6;
    const totalGapHeight = gap * (rows - 1);
    const totalGapWidth = gap * (cols - 1);
    const boxHeight = Math.floor((availableHeight - totalGapHeight) / rows);
    const boxWidth = Math.floor((availableWidth - totalGapWidth) / cols);
    boxSize = Math.min(boxHeight, boxWidth, MAX_BOX_SIZE);
    gridStyle = { 
      gridTemplateColumns: `repeat(${cols}, ${boxSize}px)`,
      gridTemplateRows: `repeat(${rows}, ${boxSize}px)`,
      gap: `${gap}px`,
      flex: '1 1 0',
      minHeight: 0,
      justifyContent: 'center'
    };
    boxClass = "border-2 border-gray-800 rounded-md";
  } else if (count === 6) {
    // Bi-Monthly: 6 columns x 1 row
    rows = 1;
    cols = 6;
    const totalGapWidth = gap * (cols - 1);
    boxSize = Math.min(availableHeight, Math.floor((availableWidth - totalGapWidth) / cols), MAX_BOX_SIZE);
    gridStyle = { 
      gridTemplateColumns: `repeat(${cols}, ${boxSize}px)`,
      gap: `${gap}px`,
      flex: '1 1 0',
      minHeight: 0,
      justifyContent: 'center',
      alignContent: 'center'
    };
    boxClass = "border-2 border-gray-800 rounded-md";
  } else if (count === 4) {
    // Quarterly: 4 columns x 1 row
    rows = 1;
    cols = 4;
    const totalGapWidth = gap * (cols - 1);
    boxSize = Math.min(availableHeight, Math.floor((availableWidth - totalGapWidth) / cols), MAX_BOX_SIZE);
    gridStyle = { 
      gridTemplateColumns: `repeat(${cols}, ${boxSize}px)`,
      gap: `${gap}px`,
      flex: '1 1 0',
      minHeight: 0,
      justifyContent: 'center',
      alignContent: 'center'
    };
    boxClass = "border-2 border-gray-800 rounded-lg";
  } else if (count === 1) {
    // Yearly - use max size that fits
    containerClass = "flex justify-center items-center";
    boxSize = Math.min(availableHeight, availableWidth, MAX_BOX_SIZE);
    gridStyle = { flex: '1 1 0', minHeight: 0 };
    boxClass = "border-4 border-gray-800 rounded-xl";
  } else if (count > 100) {
    // Daily (365) or large custom - calculate optimal grid
    gap = 2;
    // Estimate columns based on aspect ratio and count
    // Try to create a roughly square grid
    const aspectRatio = availableWidth / availableHeight;
    const estimatedCols = Math.ceil(Math.sqrt(count * aspectRatio));
    cols = Math.max(15, Math.min(estimatedCols, 25)); // Reasonable range: 15-25 columns
    rows = Math.ceil(count / cols);
    
    // Calculate box size based on available space
    const totalGapHeight = gap * (rows - 1);
    const totalGapWidth = gap * (cols - 1);
    const boxHeight = Math.floor((availableHeight - totalGapHeight) / rows);
    const boxWidth = Math.floor((availableWidth - totalGapWidth) / cols);
    boxSize = Math.max(3, Math.min(boxHeight, boxWidth, MAX_BOX_SIZE)); // Minimum 3px, max 30px, use smaller dimension
    
    gridStyle = { 
      gridTemplateColumns: `repeat(${cols}, ${boxSize}px)`,
      gap: `${gap}px`,
      flex: '1 1 0',
      minHeight: 0,
      justifyContent: 'center',
      alignContent: 'flex-start'
    };
    boxClass = "border border-gray-600 rounded-[1px]";
  } else {
    // Default / Custom small - calculate to fit
    cols = Math.ceil(Math.sqrt(count * 1.2));
    rows = Math.ceil(count / cols);
    const totalGapHeight = gap * (rows - 1);
    const totalGapWidth = gap * (cols - 1);
    const boxHeight = Math.floor((availableHeight - totalGapHeight) / rows);
    const boxWidth = Math.floor((availableWidth - totalGapWidth) / cols);
    boxSize = Math.min(boxHeight, boxWidth, MAX_BOX_SIZE);
    gridStyle = { 
      gridTemplateColumns: `repeat(${cols}, ${boxSize}px)`,
      gap: `${gap}px`,
      flex: '1 1 0',
      minHeight: 0,
      justifyContent: 'center',
      alignContent: 'flex-start'
    };
    boxClass = "border-2 border-gray-800 rounded-sm";
  }

  return (
    <div className="w-full break-inside-avoid flex flex-col flex-1 min-h-0">
      <div className="flex justify-between items-end mb-3 border-b-2 border-dashed border-gray-300 pb-1.5 flex-shrink-0">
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
            style={{ 
              borderColor: habit.color,
              width: `${boxSize}px`,
              height: `${boxSize}px`
            }}
          />
        ))}
      </div>
    </div>
  );
};