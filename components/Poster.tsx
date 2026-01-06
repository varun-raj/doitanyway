import React from 'react';
import { Habit, TextStyle, PaperSize, PAPER_DIMENSIONS } from '../types';
import { PosterGrid } from './PosterGrid';

interface PosterProps {
  username: string;
  habits: Habit[];
  captionStyle: TextStyle;
  headingStyle: TextStyle;
  paperSize: PaperSize;
}

export const Poster: React.FC<PosterProps> = ({ username, habits, captionStyle, headingStyle, paperSize }) => {
  const dimensions = PAPER_DIMENSIONS[paperSize];
  
  // Calculate available dimensions for boxes
  // Convert mm to pixels (1mm ≈ 3.7795px at 96 DPI)
  const mmToPx = 3.7795;
  const padding = 15; // 15mm on each side
  const paddingPx = padding * mmToPx * 2; // Total padding (top + bottom)
  
  const paperWidthMm = parseFloat(dimensions.width);
  const paperHeightMm = parseFloat(dimensions.height);
  const availableWidthPx = (paperWidthMm - padding * 2) * mmToPx;
  const availableHeightPx = (paperHeightMm - padding * 2) * mmToPx;
  
  // Estimate header height (~120px) and footer (~30px), gaps between sections (12px)
  const headerHeightPx = 120;
  const footerHeightPx = 30;
  const gapsPx = 12; // 6px gap * 2 gaps between 3 sections
  const sectionHeightPx = (availableHeightPx - headerHeightPx - footerHeightPx - gapsPx) / 3;
  
  // Heading takes about 50px including margins
  const headingHeightPx = 50;
  const gridHeightPx = sectionHeightPx - headingHeightPx;

  return (
    <>
      <style>
        {`@media print { 
           @page { 
             size: ${paperSize} portrait; 
             margin: 0; 
           } 
        }`}
      </style>
      <div 
        className="print-container bg-white mx-auto shadow-2xl transition-all duration-500 ease-in-out relative overflow-hidden flex flex-col"
        style={{
          width: dimensions.width,
          height: dimensions.height,
          padding: '15mm', // Reduced print margin
        }}
      >
        {/* Decorative background element - subtle dot grid */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
          style={{
            backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}
        />

        <header className="mb-8 border-b-4 border-black pb-4 relative z-10 text-center flex-shrink-0">
          <h1 className="font-hand text-5xl font-bold text-gray-900 leading-none mb-3">
            Do It Anyway
          </h1>
          <div className="inline-block">
            <div 
              className={`min-w-[300px] px-8 py-2 ${captionStyle.fontFamily} ${captionStyle.fontSize}`}
              style={{ color: captionStyle.color }}
            >
              {username || "Caption"}
            </div>
          </div>
        </header>

        <div className="relative z-10 flex flex-col gap-6 flex-1 min-h-0">
          {habits.length === 0 ? (
            <div className="text-center py-20 text-gray-300 font-hand text-4xl border-4 border-dashed border-gray-200 rounded-xl">
              Add habits from the sidebar to see them here!
            </div>
          ) : (
            habits.map((habit) => (
              <PosterGrid 
                key={habit.id} 
                habit={habit} 
                headingStyle={headingStyle}
                availableWidth={availableWidthPx}
                availableHeight={gridHeightPx}
              />
            ))
          )}
        </div>

        <footer className="absolute bottom-4 left-0 w-full text-center text-gray-300 font-hand text-base z-10">
          Keep going. You got this.
        </footer>
      </div>
    </>
  );
};