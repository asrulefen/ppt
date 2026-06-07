import React, { useState } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from './ui/Button';
import { FileUploadZone } from './ui/FileUploadZone';

export default function InputPage({ onNavigate, onStartGenerate }) {
  const [file, setFile] = useState(null);
  const [prompt, setPrompt] = useState('');
  const [styleHint, setStyleHint] = useState('modern-professional');
  const [customStyleHint, setCustomStyleHint] = useState('');
  const [slideCount, setSlideCount] = useState(8);
  const [language, setLanguage] = useState('id');

  const handleGenerate = () => {
    if (!file && !prompt.trim()) {
      alert('Mohon upload file atau ketik topik presentasi.');
      return;
    }
    const finalStyleHint = styleHint === 'custom' ? customStyleHint : styleHint;
    if (styleHint === 'custom' && !customStyleHint.trim()) {
      alert('Mohon isi gaya desain custom Anda.');
      return;
    }
    onStartGenerate({ file, prompt, styleHint: finalStyleHint, slideCount, language });
  };

  return (
    <div className="input-page">
      <button className="btn-icon back-btn" onClick={() => onNavigate('landing')} style={{ background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border)', padding: '10px', borderRadius: '10px' }}>
        <ArrowLeft size={20} />
      </button>

      <h1>Mulai Buat Presentasi</h1>
      <p className="subtitle">Berikan konteks untuk AI kami</p>

      <div className="input-container">
        <FileUploadZone 
          selectedFile={file} 
          onFileSelect={setFile} 
          onClear={() => setFile(null)} 
        />

        <div className="divider-or">ATAU KETIK TOPIK</div>

        <div className="prompt-area">
          <textarea 
            placeholder="Contoh: Buatkan presentasi tentang sejarah kemerdekaan Indonesia. Fokus pada peran pemuda dan teks proklamasi..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={file !== null}
          ></textarea>
        </div>

        <div className="options-row">
          <div className="option-group">
            <label>Jumlah Slide</label>
            <input 
              type="number" 
              min="3" 
              max="20" 
              value={slideCount} 
              onChange={(e) => setSlideCount(parseInt(e.target.value) || 8)} 
            />
          </div>
          
          <div className="option-group">
            <label>Bahasa</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="id">Bahasa Indonesia</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>

        <div className="option-group">
          <label>Design Mood / Style Hint (AI Guide)</label>
          <select value={styleHint} onChange={(e) => setStyleHint(e.target.value)} style={{ marginBottom: styleHint === 'custom' ? '8px' : '0' }}>
            <option value="modern-professional">Modern & Professional (Corporate/Academic)</option>
            <option value="creative-vibrant">Creative & Vibrant (Colorful, bold)</option>
            <option value="minimalist-clean">Minimalist & Clean (Lots of white space)</option>
            <option value="dark-futuristic">Dark & Futuristic (Neon, tech-focused)</option>
            <option value="elegant-classic">Elegant & Classic (Serif fonts, gold/warm tones)</option>
            <option value="custom">Custom (Isi Sendiri)</option>
          </select>
          {styleHint === 'custom' && (
            <input 
              type="text" 
              placeholder="Contoh: Tema laut dengan warna biru laut cerah dan tipografi rounded" 
              value={customStyleHint}
              onChange={(e) => setCustomStyleHint(e.target.value)}
            />
          )}
        </div>

        <Button 
          className="generate-btn" 
          icon={<Sparkles size={20} />} 
          onClick={handleGenerate}
        >
          Generate Presentasi Sekarang
        </Button>
      </div>
    </div>
  );
}
