import React from 'react';
import { usePlaybackStore } from '../stores/playbackStores';

export const AnnotationPanel: React.FC = () => {
  const { steps, currentStep } = usePlaybackStore();
  const currentSnapshot = steps.find(s => s.stepNumber === currentStep);

  if (!currentSnapshot?.annotations.length) return null;

  return (
    <div className="bg-gray-800 p-4 border-l border-gray-700 overflow-y-auto max-h-full">
      <h3 className="text-sm font-semibold text-blue-400 mb-3">📝 Annotations</h3>
      <div className="space-y-3">
        {currentSnapshot.annotations.map((ann) => (
          <div key={ann.id} className="bg-gray-750 p-3 rounded border border-gray-600">
            {ann.lineStart && (
              <span className="text-xs text-gray-400 block mb-1">Line {ann.lineStart}</span>
            )}
            <p className="text-sm text-gray-200">{ann.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};