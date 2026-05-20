import React from 'react'
import CauseEditor from './CauseEditor'

const CategoryEditor = ({ category, updateCategoryName, deleteCategory, addCause, updateCauseText, deleteCause }) => (
  <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 mb-4 shadow-sm hover:shadow-md transition-all">
    <div className="flex items-center gap-2 mb-3">
      <input 
        type="text" 
        value={category.name} 
        onChange={(e) => updateCategoryName(category.id, e.target.value)} 
        placeholder="Category (e.g., Equipment)"
        className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 transition-colors"
      />
      <button 
        onClick={() => deleteCategory(category.id)} 
        className="bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 text-sm font-medium transition-colors px-3 py-2 rounded-md"
      >
        Delete
      </button>
    </div>

    {/* Map through the causes */}
    <div className="space-y-1">
      {category.causes.map(cause => (
        <CauseEditor 
          key={cause.id} 
          cause={cause} 
          categoryId={category.id} 
          updateCauseText={updateCauseText} 
          deleteCause={deleteCause} 
        />
      ))}
    </div>

    <button 
      onClick={() => addCause(category.id)} 
      className="mt-3 w-full bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-md py-1.5 text-sm font-medium transition-colors"
    >
      + Add Root Cause
    </button>
  </div>
);

export default CategoryEditor