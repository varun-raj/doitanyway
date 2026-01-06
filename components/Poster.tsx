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
        className="print-container bg-white mx-auto shadow-2xl transition-all duration-500 ease-in-out relative overflow-hidden"
        style={{
          width: dimensions.width,
          minHeight: dimensions.height,
          padding: '20mm', // Standard print margin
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

        <header className="mb-16 border-b-4 border-black pb-8 relative z-10 text-center">
          <h1 className="font-hand text-8xl font-bold text-gray-900 leading-none mb-6">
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

        <div className="relative z-10 flex flex-col gap-12">
          {habits.length === 0 ? (
            <div className="text-center py-20 text-gray-300 font-hand text-4xl border-4 border-dashed border-gray-200 rounded-xl">
              Add habits from the sidebar to see them here!
            </div>
          ) : (
            habits.map((habit) => (
              <PosterGrid key={habit.id} habit={habit} headingStyle={headingStyle} />
            ))
          )}
        </div>

        <footer className="absolute bottom-6 left-0 w-full text-center text-gray-300 font-hand text-lg z-10 print:bottom-4">
          Keep going. You got this.
        </footer>
      </div>
    </>
  );
};