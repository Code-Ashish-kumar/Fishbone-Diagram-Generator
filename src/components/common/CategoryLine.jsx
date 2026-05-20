import React from 'react'
import CauseLine from './causeLine';

const CategoryLine = ({category, outerX, outerY, attachX, centerY, isTop}) => {
    return (
        <g key={category.id}>
            {/* Draw Category Rib */}
            <line x1={outerX} y1={outerY} x2={attachX} y2={centerY} stroke="#64748b" strokeWidth="3" />
            
            {/* Category Label Box */}
            <rect x={outerX - 60} y={isTop ? outerY - 30 : outerY + 5} width="120" height="25" rx="4" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
            <text x={outerX} y={isTop ? outerY - 13 : outerY + 22} textAnchor="middle" className="text-sm font-bold fill-slate-700 pointer-events-none">
                {category.name || "Category"}
            </text>

            {/* Draw Causes (Bones) */}
            {category.causes.map((cause, causeIndex) => {
                // Determine position along the rib line (from 20% to 80% along the line)
                const causeCount = category.causes.length;
                const positionRatio = causeCount > 1 
                    ? 0.2 + (0.6 * (causeIndex / (causeCount - 1))) 
                    : 0.5;

                // Linear interpolation to find X and Y on the diagonal line
                const causeAttachX = outerX + (attachX - outerX) * positionRatio;
                const causeAttachY = outerY + (centerY - outerY) * positionRatio;
                const causeEndX = causeAttachX - 60; // Line points left

                return (
                    <CauseLine key={cause.id} cause={cause} causeEndX={causeEndX} causeAttachY={causeAttachY} causeAttachX={causeAttachX} />
                );
            })}
        </g>
    );
}

export default CategoryLine