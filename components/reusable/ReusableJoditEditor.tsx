'use client';

import dynamic from 'next/dynamic';
import { useTheme } from 'next-themes';
import type React from 'react';
import { useMemo } from 'react';
import { useNoteEditorStore } from '@/src/store/zustand/useNoteEditorStore';

const JoditEditor = dynamic(() => import('jodit-react'), {
  ssr: false,
});

interface Props {
  editorRef: any;
  minHeight?: number;
}

const ReusableJoditEditor: React.FC<Props> = ({ editorRef, minHeight = 350 }) => {
  const { content, setField } = useNoteEditorStore();
  const { theme, systemTheme } = useTheme();

  const resolvedTheme = theme === 'system' ? systemTheme : theme;
  const isDark = resolvedTheme === 'dark';

  const config = useMemo(
    () => ({
      readonly: false,
      minHeight,
      toolbar: true,
      toolbarSticky: false,
      toolbarAdaptive: false,

      statusbar: true, // keep bottom bar

      buttons: ['bold', 'italic', 'underline', '|', 'paragraph', 'ul', 'ol'],

      theme: isDark ? 'dark' : 'default',

      style: {
        background: isDark ? '#000000' : '#ffffff',
        color: isDark ? '#ffffff' : '#000000',
      },
    }),
    [isDark, minHeight],
  );

  return (
    <div className={`w-full rounded-md border ${isDark ? 'bg-black border-black' : 'bg-white border-gray-200'}`}>
      <JoditEditor ref={editorRef} value={content} config={config} onBlur={newContent => setField('content', newContent)} />
    </div>
  );
};

export default ReusableJoditEditor;
