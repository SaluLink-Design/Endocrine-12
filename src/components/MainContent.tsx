import React, { useState } from 'react';
import { ClinicalNote, ConditionAnalysis, SelectedTreatment, AppStep } from '../types';
import NoteInput from './NoteInput';
import ConditionAnalysisComponent from './ConditionAnalysisComponent';
import TreatmentSelection from './TreatmentSelection';
import EvidenceUpload from './EvidenceUpload';
import ExportSection from './ExportSection';
import { apiService } from '../services/apiService';

interface MainContentProps {
  currentStep: AppStep;
  onNoteAnalysis: (note: ClinicalNote, analysis: ConditionAnalysis) => void;
  onConditionConfirm: () => void;
  onTreatmentSelection: (diagnostic: SelectedTreatment[], ongoing: SelectedTreatment[]) => void;
  onEvidenceUpload: (files: File[]) => void;
  onExport: () => void;
  clinicalNote: ClinicalNote | null;
  conditionAnalysis: ConditionAnalysis | null;
  selectedTreatments: { diagnostic: SelectedTreatment[]; ongoing: SelectedTreatment[] };
  evidenceFiles: File[];
}

const MainContent: React.FC<MainContentProps> = ({
  currentStep,
  onNoteAnalysis,
  onConditionConfirm,
  onTreatmentSelection,
  onEvidenceUpload,
  onExport,
  clinicalNote,
  conditionAnalysis,
  selectedTreatments,
  evidenceFiles
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNoteSubmit = async (noteText: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const analysis = await apiService.analyzeNote(noteText);
      const note: ClinicalNote = { text: noteText };
      onNoteAnalysis(note, analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze note');
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    switch (currentStep) {
      case 'note':
        return (
          <div className="note-input-container">
            <NoteInput onSubmit={handleNoteSubmit} isLoading={isLoading} error={error} />
          </div>
        );
      
      case 'condition':
        return conditionAnalysis ? (
          <ConditionAnalysisComponent
            analysis={conditionAnalysis}
            onConfirm={onConditionConfirm}
          />
        ) : null;
      
      case 'treatments':
        return conditionAnalysis ? (
          <TreatmentSelection
            condition={conditionAnalysis.detected_condition}
            onSelection={onTreatmentSelection}
            selectedTreatments={selectedTreatments}
          />
        ) : null;
      
      case 'evidence':
        return (
          <EvidenceUpload
            onUpload={onEvidenceUpload}
            evidenceFiles={evidenceFiles}
          />
        );
      
      case 'export':
        return clinicalNote && conditionAnalysis ? (
          <ExportSection
            clinicalNote={clinicalNote}
            conditionAnalysis={conditionAnalysis}
            selectedTreatments={selectedTreatments}
            evidenceFiles={evidenceFiles}
            onExport={onExport}
          />
        ) : null;
      
      default:
        return (
          <div className="main-content">
            <div className="logo-container">
              <div className="logo">
                SaluLink
              </div>
              <div className="authi-title">Authi 1.0</div>
            </div>
            <div className="disclaimer">
              Does not submit requests to medical aids
            </div>
          </div>
        );
    }
  };

  return (
    <div className="main-content">
      {renderContent()}
    </div>
  );
};

export default MainContent;

