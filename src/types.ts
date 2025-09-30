export interface ClinicalNote {
  text: string;
}

export interface ConditionAnalysis {
  detected_condition: string;
  confidence: number;
  icd_codes: Array<{
    code: string;
    description: string;
  }>;
  description: string;
}

export interface TreatmentBasket {
  procedure: string;
  code: string;
  coverage_number: number;
}

export interface SelectedTreatment {
  procedure: string;
  code: string;
  coverage_number: number;
  quantity: number;
  evidence_files: string[];
}

export interface ClaimDocument {
  original_note: string;
  confirmed_condition: string;
  selected_icd_codes: Array<{
    code: string;
    description: string;
  }>;
  diagnostic_treatments: SelectedTreatment[];
  ongoing_treatments: SelectedTreatment[];
  timestamp: string;
}

export type AppStep = 'note' | 'condition' | 'treatments' | 'evidence' | 'export';

