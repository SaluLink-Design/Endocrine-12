import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import { ClinicalNote, ConditionAnalysis, TreatmentBasket, SelectedTreatment } from './types';

function App() {
  const [currentStep, setCurrentStep] = useState<'note' | 'condition' | 'treatments' | 'evidence' | 'export'>('note');
  const [clinicalNote, setClinicalNote] = useState<ClinicalNote | null>(null);
  const [conditionAnalysis, setConditionAnalysis] = useState<ConditionAnalysis | null>(null);
  const [selectedTreatments, setSelectedTreatments] = useState<{
    diagnostic: SelectedTreatment[];
    ongoing: SelectedTreatment[];
  }>({ diagnostic: [], ongoing: [] });
  const [evidenceFiles, setEvidenceFiles] = useState<File[]>([]);

  const handleNoteAnalysis = (note: ClinicalNote, analysis: ConditionAnalysis) => {
    setClinicalNote(note);
    setConditionAnalysis(analysis);
    setCurrentStep('condition');
  };

  const handleConditionConfirm = () => {
    setCurrentStep('treatments');
  };

  const handleTreatmentSelection = (diagnostic: SelectedTreatment[], ongoing: SelectedTreatment[]) => {
    setSelectedTreatments({ diagnostic, ongoing });
    setCurrentStep('evidence');
  };

  const handleEvidenceUpload = (files: File[]) => {
    setEvidenceFiles(files);
    setCurrentStep('export');
  };

  const handleExport = () => {
    // Handle PDF export
    console.log('Exporting PDF...');
  };

  return (
    <div className="app">
      <Sidebar />
      <MainContent
        currentStep={currentStep}
        onNoteAnalysis={handleNoteAnalysis}
        onConditionConfirm={handleConditionConfirm}
        onTreatmentSelection={handleTreatmentSelection}
        onEvidenceUpload={handleEvidenceUpload}
        onExport={handleExport}
        clinicalNote={clinicalNote}
        conditionAnalysis={conditionAnalysis}
        selectedTreatments={selectedTreatments}
        evidenceFiles={evidenceFiles}
      />
    </div>
  );
}

export default App;