import React, { useState } from 'react';
import { usePlaybackStore } from '../stores/playbackStores';

export const EnhancedSidebar: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'comments' | 'files'>('comments');
    const { steps, currentStep } = usePlaybackStore();

    const currentSnapshot = steps.find(s => s.stepNumber === currentStep);
    const annotations = currentSnapshot?.annotations || [];

    return (
        <div className="w-80 bg-gray-800 border-r border-gray-700 flex flex-col">
            {/* Tab Header */}
            <div className="flex border-b border-gray-700">
                <button
                    onClick={() => setActiveTab('comments')}
                    className={`flex-1 py-2 text-sm font-medium transition ${activeTab === 'comments'
                        ? 'bg-gray-700 text-white border-b-2 border-blue-500'
                        : 'text-gray-400 hover:text-white'
                        }`}
                >
                    💬 Comments
                </button>
                <button
                    onClick={() => setActiveTab('files')}
                    className={`flex-1 py-2 text-sm font-medium transition ${activeTab === 'files'
                        ? 'bg-gray-700 text-white border-b-2 border-blue-500'
                        : 'text-gray-400 hover:text-white'
                        }`}
                >
                    📁 File System
                </button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {activeTab === 'comments' ? (
                    <>
                        {annotations.length === 0 ? (
                            <div className="text-center text-gray-500 mt-10">
                                <p className="text-sm">No comments for this step.</p>
                            </div>
                        ) : (
                            annotations.map((ann, idx) => (
                                <div
                                    key={ann.id || idx}
                                    className="bg-gray-700/50 rounded-lg p-3 border border-gray-600 hover:border-gray-500 transition"
                                >
                                    {/* Comment Header */}
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold">
                                            A
                                        </div>
                                        <span className="text-xs text-gray-300">
                                            Step {currentStep} • {ann.lineStart ? `Line ${ann.lineStart}` : 'General'}
                                        </span>
                                    </div>

                                    {/* Comment Body */}
                                    <p className="text-sm text-gray-200 leading-relaxed">
                                        {ann.text}
                                    </p>
                                </div>
                            ))
                        )}
                    </>
                ) : (
                    /* File System Tab (Placeholder) */
                    <div className="text-sm text-gray-400">
                        <ul className="space-y-2">
                            {steps
                                .map(s => s.fileName)
                                .filter((f, i, arr) => arr.indexOf(f) === i) // Unique files
                                .map((file, idx) => (
                                    <li key={idx} className="flex items-center gap-2 py-1 px-2 hover:bg-gray-700 rounded cursor-pointer">
                                        <span className="text-yellow-400">📄</span>
                                        {file}
                                    </li>
                                ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};