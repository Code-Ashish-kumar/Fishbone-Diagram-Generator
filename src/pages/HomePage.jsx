import React, { useEffect } from 'react'
import { useState } from 'react'
import CategoryEditor from '../components/core/home/CategoryEditor'
import { FishboneCanvas } from '../components/common/FishboneCanvas';
import * as htmlToImage from 'html-to-image';

const generateId = () => Math.random().toString(36).substr(2, 9);

const HomePage = () => {
    // 1. STATE INITIALIZATION (The JSON Schema)
    const [diagramData, setDiagramData] = useState(() => {
        const savedData = localStorage.getItem('fishboneData');   
        return savedData ? JSON.parse(savedData) : { problemStatement: "", categories: [] };
    });

    useEffect(() => {
        localStorage.setItem('fishboneData', JSON.stringify(diagramData));
    }, [diagramData]);

    const [isDarkMode, setIsDarkMode] = useState(false);

    const toggleDarkMode = () => {
        setIsDarkMode(prev => !prev);
        if (!isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    // 2. STATE HANDLERS (The CRUD Logic)
    
    // Update the main problem statement
    const updateProblem = (newText) => {
        setDiagramData(prev => ({
        ...prev,
        problemStatement: newText
        }));
    };

    // Add a new empty category
    const addCategory = () => {
        setDiagramData(prev => ({
        ...prev,
        categories: [
            ...prev.categories,
            { id: `cat-${generateId()}`, name: "", causes: [] }
        ]
        }));
    };

    // Update a category's name
    const updateCategoryName = (categoryId, newName) => {
        setDiagramData(prev => ({
        ...prev,
        categories: prev.categories.map(cat => 
            cat.id === categoryId ? { ...cat, name: newName } : cat
        )
        }));
    };

    // Delete an entire category
    const deleteCategory = (categoryId) => {
        setDiagramData(prev => ({
        ...prev,
        categories: prev.categories.filter(cat => cat.id !== categoryId)
        }));
    };

    // Add a new empty cause to a specific category
    const addCause = (categoryId) => {
        setDiagramData(prev => ({
        ...prev,
        categories: prev.categories.map(cat => 
            cat.id === categoryId 
            ? { ...cat, causes: [...cat.causes, { id: `cause-${generateId()}`, text: "" }] }
            : cat
        )
        }));
    };

    // Update a specific cause's text
    const updateCauseText = (categoryId, causeId, newText) => {
        setDiagramData(prev => ({
        ...prev,
        categories: prev.categories.map(cat => 
            cat.id === categoryId 
            ? { 
                ...cat, 
                causes: cat.causes.map(cause => 
                    cause.id === causeId ? { ...cause, text: newText } : cause
                ) 
                }
            : cat
        )
        }));
    };

    // Delete a specific cause
    const deleteCause = (categoryId, causeId) => {
        setDiagramData(prev => ({
        ...prev,
        categories: prev.categories.map(cat => 
            cat.id === categoryId 
            ? { ...cat, causes: cat.causes.filter(cause => cause.id !== causeId) }
            : cat
        )
        }));
    };

    const handleExport = async () => {
        // Target the specific div holding your SVG diagram
        const canvasElement = document.getElementById('diagram-export-area');
        if (!canvasElement) return;

        try {
        // Convert the DOM element to a data URL using html-to-image
        // Using toPng supports modern color functions like oklch from Tailwind 4
        const dataUrl = await htmlToImage.toPng(canvasElement, {
            backgroundColor: isDarkMode ? '#0f172a' : '#ffffff', // matches slate-900 / slate-100
            pixelRatio: 2 // High-resolution export
        });
        
        // Create a fake link and trigger the download
        const link = document.createElement('a');
        link.download = 'fishbone-analysis.png';
        link.href = dataUrl;
        link.click();
        } catch (error) {
            console.error('Error exporting image:', error);
            alert('Failed to export diagram.');
        }
    };

    // 3. RENDERING THE COMPONENT
    return (
        <div className="flex h-screen w-screen bg-slate-50 dark:bg-slate-900 font-sans overflow-hidden transition-colors">
      
            {/* LEFT PANEL: The Input Sidebar */}
            <div className="w-[27%] bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col h-full shrink-0 shadow-sm z-10 transition-colors">
                
                {/* Sidebar Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 transition-colors">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Diagram Controls</h2>
                        <button 
                            onClick={toggleDarkMode}
                            className="p-2 rounded-md border border-slate-200 dark:border-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                            aria-label="Toggle Dark Mode"
                        >
                            {isDarkMode ? '🌙' : '☀️'}
                        </button>
                    </div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                        Core Problem Statement
                    </label>
                    <textarea 
                        value={diagramData.problemStatement} 
                        onChange={(e) => updateProblem(e.target.value)} 
                        placeholder="What problem are you trying to solve?"
                        className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-md text-sm resize-none min-h-20 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-inner bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                    />
                </div>

                {/* Export & Clear Buttons */}
                <div className="flex gap-2 border-b border-slate-200 dark:border-slate-700 px-5 py-4">
                    <button 
                        onClick={handleExport}
                        className="flex-1 bg-slate-800 hover:bg-slate-900 text-white dark:bg-slate-900 dark:hover:bg-slate-700 py-2 px-4 rounded-md text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Export as PNG
                    </button>
                    <button 
                        onClick={() => {
                        if(window.confirm('Clear all data?')) {
                            setDiagramData({ problemStatement: "", categories: [] });
                        }
                        }}
                        className="px-4 py-2 bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 rounded-md text-sm font-semibold transition-colors"
                    >
                        Clear
                    </button>
                </div>

                {/* Sidebar Scrollable Content */}
                <div className="p-5 overflow-y-auto flex-1 custom-scrollbar">
                {diagramData.categories.map(category => (
                    <CategoryEditor 
                        key={category.id} 
                        category={category} 
                        updateCategoryName={updateCategoryName} 
                        deleteCategory={deleteCategory} 
                        addCause={addCause} 
                        updateCauseText={updateCauseText} 
                        deleteCause={deleteCause} 
                    />
                ))}

                <button 
                    onClick={addCategory} 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-md py-3 text-sm font-bold shadow-sm transition-colors mt-2"
                >
                    + Add New Category
                </button>
                </div>
            </div>

            {/* RIGHT PANEL: The Canvas */}
            <div className="flex-1 bg-slate-100 dark:bg-slate-900 flex flex-col items-center justify-center relative overflow-hidden transition-colors">
                <div className='flex fixed top-0 mt-4'>
                    <h2 className='text-slate-800 dark:text-slate-100 text-lg font-bold transition-colors'>Fishbone Diagram</h2>
                </div>

                <div id="diagram-export-area" className='w-full h-full flex items-center justify-center p-4'>
                    {diagramData.categories.length === 0 && !diagramData.problemStatement ? (
                        <div className="text-center text-slate-400 dark:text-slate-500">
                        <p className="text-lg font-medium">Your canvas is empty.</p>
                        <p className="text-sm mt-2">Start typing a problem statement or add a category to begin drawing.</p>
                        </div>
                    ) : (
                        <FishboneCanvas data={diagramData} />
                    )}
                </div>
            </div>

        </div>
    )
}

export default HomePage