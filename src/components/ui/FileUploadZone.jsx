import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';

export function FileUploadZone({ onFileSelect, selectedFile, onClear }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      validateAndSelect(file);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSelect(e.target.files[0]);
    }
  };

  const validateAndSelect = (file) => {
    const ext = file.name.split('.').pop().toLowerCase();
    if (['pdf', 'doc', 'docx'].includes(ext)) {
      onFileSelect(file);
    } else {
      alert('Tipe file tidak didukung. Harap upload PDF atau Word (.docx)');
    }
  };

  const triggerSelect = () => {
    fileInputRef.current?.click();
  };

  if (selectedFile) {
    return (
      <div className="file-preview">
        <FileText size={32} color="var(--accent)" />
        <div className="file-info">
          <div className="file-name">{selectedFile.name}</div>
          <div className="file-size">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</div>
        </div>
        <button className="btn-icon" onClick={onClear} title="Remove file" style={{ background: 'transparent', color: 'var(--text-secondary)' }}>
          <X size={20} />
        </button>
      </div>
    );
  }

  return (
    <div 
      className={`upload-zone ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={triggerSelect}
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept=".pdf,.doc,.docx"
      />
      <UploadCloud className="upload-icon" />
      <h3>Upload PDF atau Word</h3>
      <p>Drag & drop file ke sini, atau klik untuk browse</p>
    </div>
  );
}
