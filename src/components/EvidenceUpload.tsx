import React, { useState, useRef } from 'react';
import { Upload, X } from 'lucide-react';

interface EvidenceUploadProps {
  onUpload: (files: File[]) => void;
  evidenceFiles: File[];
}

const EvidenceUpload: React.FC<EvidenceUploadProps> = ({ onUpload, evidenceFiles }) => {
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (files: FileList | null) => {
    if (files) {
      const newFiles = Array.from(files);
      onUpload([...evidenceFiles, ...newFiles]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleRemoveFile = (index: number) => {
    const newFiles = evidenceFiles.filter((_, i) => i !== index);
    onUpload(newFiles);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleConfirm = () => {
    // Move to next step
    console.log('Evidence upload confirmed');
  };

  return (
    <div className="evidence-upload">
      <h2 className="section-title">Upload Supporting Evidence</h2>
      
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '20px' }}>
        Upload images, lab results, or notes to support your selected treatments.
      </p>

      <div
        className={`upload-area ${dragOver ? 'dragover' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={handleUploadClick}
      >
        <Upload className="upload-icon" />
        <div className="upload-text">
          <p>Click to upload or drag and drop files here</p>
          <p style={{ fontSize: '14px', marginTop: '5px' }}>
            Supports: Images, PDFs, Documents
          </p>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,.pdf,.doc,.docx,.txt"
        onChange={(e) => handleFileSelect(e.target.files)}
        style={{ display: 'none' }}
      />
        onChange={(e) => handleFileSelect(e.target.files)}
        style={{ display: 'none' }}
      />

      {evidenceFiles.length > 0 && (
        <div className="file-list">
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>
            Uploaded Files:
          </h3>
          {evidenceFiles.map((file, index) => (
            <div key={index} className="file-item">
              <span className="file-name">{file.name}</span>
              <button
                className="remove-file"
                onClick={() => handleRemoveFile(index)}
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <button
          className="analyze-btn"
          onClick={handleConfirm}
        >
          Continue to Export
        </button>
      </div>
    </div>
  );
};

export default EvidenceUpload;

