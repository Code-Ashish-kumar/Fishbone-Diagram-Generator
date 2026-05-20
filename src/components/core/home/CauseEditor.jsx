import React from 'react'

const CauseEditor = ({ cause, categoryId, updateCauseText, deleteCause }) => (
  <div className="flex gap-2 mt-2 pl-4">
    <input 
      value={cause.text} 
      onChange={(e) => updateCauseText(categoryId, cause.id, e.target.value)} 
      placeholder="Enter specific cause..."
      className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
    />
    <button 
      onClick={() => deleteCause(categoryId, cause.id)} 
      className="bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 px-3 py-2 rounded-md font-bold transition-colors"
      title="Delete Cause"
    >
      ✕
    </button>
  </div>
);

export default CauseEditor