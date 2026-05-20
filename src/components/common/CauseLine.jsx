import React from 'react'

const CauseLine = ({ cause, causeEndX, causeAttachY, causeAttachX }) => {
    return (
        <g key={cause.id}>
            {/* Horizontal Bone Line */}
            <line x1={causeEndX} y1={causeAttachY} x2={causeAttachX} y2={causeAttachY} stroke="#94a3b8" strokeWidth="1.5" />
            {/* Cause Text */}
            <text x={causeEndX - 5} y={causeAttachY + 4} textAnchor="end" className="text-xs fill-slate-600">
                {cause.text}
            </text>
        </g>
    );
}

export default CauseLine