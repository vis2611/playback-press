import React from 'react';
import { loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import { usePlaybackStore } from '../stores/playbackStores';
import { DiffEditor } from '@monaco-editor/react';

loader.config({ monaco });

export const CodeDiffView: React.FC = () => {
  const { steps, currentStep, language } = usePlaybackStore();

  const currentSnapshot = steps.find(s => s.stepNumber === currentStep);
  const prevSnapshot = steps.find(s => s.stepNumber === currentStep - 1);

  const original = prevSnapshot?.content || '// Initial state\n';
  const modified = currentSnapshot?.content || '';

  return (
    <div className="flex-1 bg-gray-900">
      <DiffEditor
        height="100%"
        language={language}
        theme="vs-dark"
        original={original}
        modified={modified}
        options={{
          readOnly: true,
          renderSideBySide: false,
          diffWordWrap: 'on',
          renderIndicators: true,
          minimap: { enabled: false },
        }}
      />
    </div>
  );
};