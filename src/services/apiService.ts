import axios from 'axios';
import { ConditionAnalysis, TreatmentBasket } from '../types';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

export const apiService = {
  async analyzeNote(noteText: string): Promise<ConditionAnalysis> {
    try {
      const response = await api.post('/analyze-note', { text: noteText });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.detail || 'Failed to analyze note');
      }
      throw error;
    }
  },

  async getAvailableConditions(): Promise<string[]> {
    try {
      const response = await api.get('/conditions');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.detail || 'Failed to get conditions');
      }
      throw error;
    }
  },

  async getTreatmentBaskets(conditionName: string): Promise<{
    diagnostic_basket: TreatmentBasket[];
    ongoing_management_basket: TreatmentBasket[];
  }> {
    try {
      const response = await api.get(`/condition/${encodeURIComponent(conditionName)}/treatments`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.detail || 'Failed to get treatment baskets');
      }
      throw error;
    }
  },

  async uploadEvidence(formData: FormData): Promise<{ filename: string; original_name: string }> {
    try {
      const response = await api.post('/upload-evidence', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.detail || 'Failed to upload evidence');
      }
      throw error;
    }
  },

  async generateClaimPDF(claimData: any): Promise<Blob> {
    try {
      const response = await api.post('/generate-claim-pdf', claimData, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.detail || 'Failed to generate PDF');
      }
      throw error;
    }
  },
};

