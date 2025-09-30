import React, { useState, useEffect } from 'react';
import { TreatmentBasket, SelectedTreatment } from '../types';
import { apiService } from '../services/apiService';

interface TreatmentSelectionProps {
  condition: string;
  onSelection: (diagnostic: SelectedTreatment[], ongoing: SelectedTreatment[]) => void;
  selectedTreatments: { diagnostic: SelectedTreatment[]; ongoing: SelectedTreatment[] };
}

const TreatmentSelection: React.FC<TreatmentSelectionProps> = ({
  condition,
  onSelection,
  selectedTreatments
}) => {
  const [diagnosticBasket, setDiagnosticBasket] = useState<TreatmentBasket[]>([]);
  const [ongoingBasket, setOngoingBasket] = useState<TreatmentBasket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDiagnostic, setSelectedDiagnostic] = useState<Map<string, number>>(new Map());
  const [selectedOngoing, setSelectedOngoing] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    loadTreatmentBaskets();
  }, [condition]);

  const loadTreatmentBaskets = async () => {
    try {
      setIsLoading(true);
      const treatments = await apiService.getTreatmentBaskets(condition);
      setDiagnosticBasket(treatments.diagnostic_basket || []);
      setOngoingBasket(treatments.ongoing_management_basket || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load treatments');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDiagnosticQuantityChange = (procedure: string, quantity: number) => {
    const newSelected = new Map(selectedDiagnostic);
    if (quantity > 0) {
      newSelected.set(procedure, quantity);
    } else {
      newSelected.delete(procedure);
    }
    setSelectedDiagnostic(newSelected);
  };

  const handleOngoingQuantityChange = (procedure: string, quantity: number) => {
    const newSelected = new Map(selectedOngoing);
    if (quantity > 0) {
      newSelected.set(procedure, quantity);
    } else {
      newSelected.delete(procedure);
    }
    setSelectedOngoing(newSelected);
  };

  const handleConfirm = () => {
    const diagnosticTreatments: SelectedTreatment[] = [];
    const ongoingTreatments: SelectedTreatment[] = [];

    // Convert diagnostic selections
    selectedDiagnostic.forEach((quantity, procedure) => {
      const treatment = diagnosticBasket.find(t => t.procedure === procedure);
      if (treatment) {
        diagnosticTreatments.push({
          procedure: treatment.procedure,
          code: treatment.code,
          coverage_number: treatment.coverage_number,
          quantity,
          evidence_files: []
        });
      }
    });

    // Convert ongoing selections
    selectedOngoing.forEach((quantity, procedure) => {
      const treatment = ongoingBasket.find(t => t.procedure === procedure);
      if (treatment) {
        ongoingTreatments.push({
          procedure: treatment.procedure,
          code: treatment.code,
          coverage_number: treatment.coverage_number,
          quantity,
          evidence_files: []
        });
      }
    });

    onSelection(diagnosticTreatments, ongoingTreatments);
  };

  if (isLoading) {
    return (
      <div className="treatment-section">
        <div className="loading">Loading treatment options...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="treatment-section">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div>
      {/* Diagnostic Basket */}
      <div className="treatment-section">
        <h2 className="section-title">Diagnostic Basket</h2>
        
        {diagnosticBasket.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
            No diagnostic treatments available for this condition.
          </p>
        ) : (
          diagnosticBasket.map((treatment, index) => (
            <div key={index} className="treatment-item">
              <div className="treatment-info">
                <div className="treatment-procedure">{treatment.procedure}</div>
                <div className="treatment-code">Code: {treatment.code}</div>
                <div className="treatment-code">Coverage: {treatment.coverage_number} per year</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <label
                  htmlFor={`diagnostic-quantity-${index}`}
                  style={{ fontSize: '14px', color: '#666' }}
                >
                  Quantity:
                </label>
                <input
                  id={`diagnostic-quantity-${index}`}
                  type="number"
                  min="0"
                  max={treatment.coverage_number}
                  value={selectedDiagnostic.get(treatment.procedure) || 0}
                  placeholder={`Max ${treatment.coverage_number}`}
                  title={`Enter quantity (max ${treatment.coverage_number})`}
                  onChange={(e) => handleDiagnosticQuantityChange(treatment.procedure, parseInt(e.target.value) || 0)}
                  className="quantity-input"
                />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Ongoing Management Basket */}
      <div className="treatment-section">
        <h2 className="section-title">Ongoing Management Basket</h2>
        
        {ongoingBasket.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
            No ongoing management treatments available for this condition.
          </p>
        ) : (
          ongoingBasket.map((treatment, index) => (
            <div key={index} className="treatment-item">
              <div className="treatment-info">
                <div className="treatment-procedure">{treatment.procedure}</div>
                <div className="treatment-code">Code: {treatment.code}</div>
                <div className="treatment-code">Coverage: {treatment.coverage_number} per year</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <label style={{ fontSize: '14px', color: '#666' }}>Quantity:</label>
                <input
                  type="number"
                  min="0"
                  max={treatment.coverage_number}
                  value={selectedOngoing.get(treatment.procedure) || 0}
                  onChange={(e) => handleOngoingQuantityChange(treatment.procedure, parseInt(e.target.value) || 0)}
                  className="quantity-input"
                />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Confirm Button */}
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <button
          className="analyze-btn"
          onClick={handleConfirm}
          disabled={selectedDiagnostic.size === 0 && selectedOngoing.size === 0}
        >
          Confirm Treatment Selection
        </button>
      </div>
    </div>
  );
};

export default TreatmentSelection;

