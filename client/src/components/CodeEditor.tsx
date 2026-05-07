import React, { useEffect, useRef, useState } from 'react';
import MonacoEditor, { loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import { usePlaybackStore } from '../stores/playbackStores';

loader.config({ monaco });

export const CodeEditor: React.FC = () => {
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const { steps, currentStep, language } = usePlaybackStore();
  const currentSnapshot = steps.find(s => s.stepNumber === currentStep);
  const content = currentSnapshot?.content || '';

  useEffect(() => {
    if (editorRef.current && content !== editorRef.current.getValue()) {
      setIsAnimating(true);

      // Smooth transition
      const model = editorRef.current.getModel();
      if (model) {
        // Fade out
        editorRef.current.updateOptions({ opacity: 0.5 });

        setTimeout(() => {
          // Update content
          const position = editorRef.current!.getPosition();
          model.pushEditOperations([], [{
            range: model.getFullModelRange(),
            text: content
          }], () => null);

          // Fade in
          setTimeout(() => {
            editorRef.current!.updateOptions({ opacity: 1 });
            setIsAnimating(false);
          }, 200);
        }, 200);
      }
    }
  }, [content]);

  const handleEditorDidMount = (editor: monaco.editor.IStandaloneCodeEditor) => {
    editorRef.current = editor;

    // Smooth scrolling
    editor.updateOptions({
      smoothScrolling: true,
      cursorSmoothCaretAnimation: true,
      readOnly: true,
      minimap: { enabled: false },
      fontSize: 15,
      lineHeight: 1.6,
      fontFamily: "'Fira Code', 'Consolas', monospace",
      fontLigatures: true,
      renderWhitespace: 'selection',
      automaticLayout: true,
    });
  };

  return (
    <div className={`flex-1 bg-gray-900 h-full w-full transition-opacity duration-200 ${isAnimating ? 'opacity-50' : 'opacity-100'
      }`}>
      <MonacoEditor
        language={language || 'javascript'}
        theme="vs-dark"
        value={content}
        options={{
          readOnly: true,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          fontSize: 15,
          lineHeight: 1.6,
          fontFamily: "'Fira Code', 'Consolas', monospace",
          fontLigatures: true,
          smoothScrolling: true,
          cursorSmoothCaretAnimation: true,
          renderWhitespace: 'selection',
          automaticLayout: true,
        }}
        onMount={handleEditorDidMount}
      />
    </div>
  );
};