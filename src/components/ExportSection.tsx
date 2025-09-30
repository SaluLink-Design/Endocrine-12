import React, { useState } from 'react';
import { ClinicalNote, ConditionAnalysis, SelectedTreatment } from '../types';
import { apiService } from '../services/apiService';

interface ExportSectionProps {
  clinicalNote: ClinicalNote;
  conditionAnalysis: ConditionAnalysis;
  selectedTreatments: { diagnostic: SelectedTreatment[]; ongoing: SelectedTreatment[] };
  evidenceFiles: File[];
  onExport: () => void;
}

const ExportSection: React.FC<ExportSectionProps> = ({
  clinicalNote,
  conditionAnalysis,
  selectedTreatments,
  evidenceFiles,
  onExport
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const handleExport = async () => {
    try {
      setIsExporting(true);
      setExportError(null);

      // Upload evidence files first
      const uploadedFiles: string[] = [];
      for (const file of evidenceFiles) {
        const formData = new FormData();
        formData.append('file', file);
        const response = await apiService.uploadEvidence(formData);
        uploadedFiles.push(response.filename);
      }

      // Create claim document
      const claimDocument = {
        original_note: clinicalNote.text,
        confirmed_condition: conditionAnalysis.detected_condition,
        selected_icd_codes: conditionAnalysis.icd_codes,
        diagnostic_treatments: selectedTreatments.diagnostic.map(treatment => ({
          ...treatment,
          evidence_files: uploadedFiles
        })),
        ongoing_treatments: selectedTreatments.ongoing.map(treatment => ({
          ...treatment,
          evidence_files: uploadedFiles
        })),
        timestamp: new Date().toISOString()
      };

      // Generate PDF
      const pdfBlob = await apiService.generateClaimPDF(claimDocument);
      
      // Download PDF
      const url = window.URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `claim_document_${new Date().toISOString().split('T')[0]}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      onExport();
    } catch (error) {
      setExportError(error instanceof Error ? error.message : 'Failed to export PDF');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="export-section">
      <h2 className="section-title">Export Claim Document</h2>
      
      <div style={{ textAlign: 'left', marginBottom: '30px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '15px' }}>
          Document Summary:
        </h3>
        
        <div style={{ marginBottom: '10px' }}>
          <strong>Condition:</strong> {conditionAnalysis.detected_condition}
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <strong>ICD Codes:</strong> {conditionAnalysis.icd_codes.map(icd => icd.code).join(', ')}
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <strong>Diagnostic Treatments:</strong> {selectedTreatments.diagnostic.length}
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <strong>Ongoing Treatments:</strong> {selectedTreatments.ongoing.length}
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <strong>Evidence Files:</strong> {evidenceFiles.length}
        </div>
      </div>

      {exportError && (
        <div className="error" style={{ marginBottom: '20px' }}>
          {exportError}
        </div>
      )}

      <div style={{ textAlign: 'center' }}>
        <button
          className="export-btn"
          onClick={handleExport}
          disabled={isExporting}
        >
          {isExporting ? 'Generating PDF...' : 'Export PDF Claim Document'}
        </button>
      </div>

      <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#666' }}>
        <p>This document will be formatted according to PMB compliance requirements.</p>
        <p>All selected treatments and evidence will be included in the final PDF.</p>
      </div>
    </div>
  );
};

export default ExportSection;

