import React, { useState } from 'react';

interface NoteInputProps {
  onSubmit: (noteText: string) => void;
  isLoading: boolean;
  error: string | null;
}

const NoteInput: React.FC<NoteInputProps> = ({ onSubmit, isLoading, error }) => {
  const [noteText, setNoteText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (noteText.trim()) {
      onSubmit(noteText.trim());
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="clinical-note" className="note-label">
          Patient Notes:
        </label>
        <textarea
          id="clinical-note"
          className="note-textarea"
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          placeholder="Enter the clinical note here..."
          disabled={isLoading}
        />
        
        {error && (
          <div className="error">
            {error}
          </div>
        )}
        
        <button
          type="submit"
          className="analyze-btn"
          disabled={isLoading || !noteText.trim()}
        >
          {isLoading ? 'Analyzing...' : 'Analyse Note'}
        </button>
      </form>
    </div>
  );
};

export default NoteInput;

