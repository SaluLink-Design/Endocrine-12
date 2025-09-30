import React, { useState } from 'react';
import { ConditionAnalysis } from '../types';

interface ConditionAnalysisComponentProps {
  analysis: ConditionAnalysis;
  onConfirm: () => void;
}

const ConditionAnalysisComponent: React.FC<ConditionAnalysisComponentProps> = ({
  analysis,
  onConfirm
}) => {
  const [selectedIcdCodes, setSelectedIcdCodes] = useState<Set<string>>(new Set());

  const handleIcdCodeToggle = (code: string) => {
    const newSelected = new Set(selectedIcdCodes);
    if (newSelected.has(code)) {
      newSelected.delete(code);
    } else {
      newSelected.add(code);
    }
    setSelectedIcdCodes(newSelected);
  };

  const handleConfirm = () => {
    if (selectedIcdCodes.size > 0) {
      onConfirm();
    }
  };

  return (
    <div className="condition-analysis">
      <h2 className="condition-title">Condition Analysis</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '10px' }}>
          Detected Condition: {analysis.detected_condition}
        </h3>
        
        <div style={{ marginBottom: '10px' }}>
          <span style={{ fontSize: '14px', color: '#666' }}>Confidence: </span>
          <span style={{ fontWeight: '600' }}>{(analysis.confidence * 100).toFixed(1)}%</span>
        </div>
        
        <div className="confidence-bar">
          <div 
            className="confidence-fill" 
            style={{ width: `${analysis.confidence * 100}%` }}
          />
        </div>
      </div>

      <div className="icd-codes">
        <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '15px' }}>
          Select ICD-10 Codes:
        </h3>
        
        {analysis.icd_codes.map((icd, index) => (
          <div
            key={index}
            className={`icd-code-item ${selectedIcdCodes.has(icd.code) ? 'selected' : ''}`}
            // Use only a label with the checkbox, code, and description inside; remove duplicate rendering and stray JSX.
          >
            <label
              htmlFor={`icd-checkbox-${icd.code}`}
              className="icd-checkbox-label"
              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', width: '100%' }}
            >
              <input
                type="checkbox"
                className="icd-checkbox"
                id={`icd-checkbox-${icd.code}`}
                checked={selectedIcdCodes.has(icd.code)}
                onChange={() => handleIcdCodeToggle(icd.code)}
              />
              <span className="icd-code" style={{ marginLeft: '8px' }}>{icd.code}</span>
              <span className="icd-description" style={{ marginLeft: '12px' }}>{icd.description}</span>
            </label>
            />
            <span className="icd-code">{icd.code}</span>
            <span className="icd-description">{icd.description}</span>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <button
          className="analyze-btn"
          onClick={handleConfirm}
          disabled={selectedIcdCodes.size === 0}
        >
          Confirm Condition & ICD Codes
        </button>
      </div>
    </div>
  );
};

export default ConditionAnalysisComponent;

