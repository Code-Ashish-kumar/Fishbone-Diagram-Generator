import React from 'react';
import CategoryLine from './CategoryLine';

export const FishboneCanvas = ({ data }) => {
  // SVG Canvas dimensions
  const width = 1000;
  const height = 600;
  const centerY = height / 2;
  const spineStartX = 50;
  const spineEndX = 850; // Leave room for the Head

  // Calculate dynamic spacing based on number of categories
  const numPairs = Math.max(1, Math.ceil(data.categories.length / 2));
  const spacingX = (spineEndX - spineStartX - 100) / numPairs;

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      {/* SVG Container with responsive scaling */}
      <svg 
        viewBox={`0 0 ${width} ${height}`} 
        className="w-full max-w-5xl bg-white border border-slate-200 rounded-xl shadow-sm drop-shadow-sm"
        style={{ maxHeight: '80vh' }}
      >
        {/* 1. Draw the Spine */}
        <line x1={spineStartX} y1={centerY} x2={spineEndX} y2={centerY} stroke="#334155" strokeWidth="4" />

        {/* 2. Draw the Head (Problem Statement) */}
        <polygon points={`${spineEndX},${centerY - 30} ${spineEndX + 30},${centerY} ${spineEndX},${centerY + 30}`} fill="#334155" />
        <rect x={spineEndX + 30} y={centerY - 40} width="150" height="80" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
        <foreignObject x={spineEndX + 35} y={centerY - 35} width="140" height="70">
          <div xmlns="http://www.w3.org/1999/xhtml" className="w-full h-full flex items-center justify-center text-center text-xs font-bold text-slate-800 p-1 overflow-hidden">
            {data.problemStatement || "Core Problem"}
          </div>
        </foreignObject>

        {/* 3. Draw the Ribs and Bones */}
        {data.categories.map((category, index) => {
          const isTop = index % 2 === 0;
          const pairIndex = Math.floor(index / 2);
          
          // Calculate attachment point on the spine (moving right to left)
          const attachX = spineEndX - 50 - (pairIndex * spacingX);
          
          // Calculate outer point of the rib
          const outerX = attachX - 150;
          const outerY = isTop ? 100 : height - 100;

          return (
            <CategoryLine key={category.id} category={category} outerX={outerX} outerY={outerY} attachX={attachX} centerY={centerY} isTop={isTop} />
          );
        })}
      </svg>
    </div>
  );
};