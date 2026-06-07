import React, { useState } from 'react';
import { Download, FileDown, RefreshCw, ChevronLeft, ChevronRight, Wand2 } from 'lucide-react';
import { Button } from './ui/Button';
import { SlidePreview } from './ui/SlidePreview';
import { exportToPPTX, exportToPDF } from '../services/exportService';

export default function EditorPage({ presentation, onRegenerateDesign }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [presData, setPresData] = useState(presentation);
  const [isExporting, setIsExporting] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  const activeSlide = presData.slides[activeIdx];

  const handleExportPPTX = async () => {
    setIsExporting(true);
    try {
      await exportToPPTX(presData, presData.presentationTitle);
    } catch (e) {
      alert('Gagal export PPTX: ' + e.message);
    }
    setIsExporting(false);
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      await exportToPDF('pdf-export-container', presData.presentationTitle);
    } catch (e) {
      alert('Gagal export PDF: ' + e.message);
    }
    setIsExporting(false);
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    try {
      const newData = await onRegenerateDesign(presData);
      setPresData(newData);
    } catch (e) {
      alert('Gagal regenerate design: ' + e.message);
    }
    setIsRegenerating(false);
  };

  const handleColorChange = (key, value) => {
    setPresData(prev => ({
      ...prev,
      designSystem: {
        ...prev.designSystem,
        colorPalette: {
          ...prev.designSystem.colorPalette,
          [key]: value
        }
      }
    }));
  };

  return (
    <div className="editor-page">
      <div className="editor-toolbar">
        <div className="toolbar-left">
          <div className="toolbar-title">{presData.presentationTitle}</div>
        </div>
        <div className="toolbar-right">
          <Button 
            variant="secondary" 
            size="sm" 
            icon={<Wand2 size={16} />} 
            onClick={handleRegenerate}
            disabled={isRegenerating}
          >
            {isRegenerating ? 'Generating...' : 'New AI Design'}
          </Button>
          <Button 
            variant="primary" 
            size="sm" 
            icon={<FileDown size={16} />} 
            onClick={handleExportPDF}
            disabled={isExporting}
          >
            Export PDF
          </Button>
        </div>
      </div>

      <div className="slide-sidebar">
        {presData.slides.map((slide, idx) => (
          <div 
            key={idx} 
            className={`slide-thumb ${idx === activeIdx ? 'active' : ''}`}
            onClick={() => setActiveIdx(idx)}
            style={{ width: '150px', height: '84px', flexShrink: 0 }}
          >
            <div className="thumb-number">{idx + 1}</div>
            <div style={{ transform: 'scale(0.156)', transformOrigin: 'top left', width: '960px', height: '540px', pointerEvents: 'none' }}>
              <div className="slide-canvas" style={{ width: '100%', height: '100%', borderRadius: 0, boxShadow: 'none' }}>
                <SlidePreview slide={slide} designSystem={presData.designSystem} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="slide-canvas-area">
        <div className="slide-canvas" id="main-slide-preview">
          <SlidePreview slide={activeSlide} designSystem={presData.designSystem} slideIndex={activeIdx} totalSlides={presData.slides.length} />
        </div>
        
        {/* Navigation Overlays */}
        <div style={{ position: 'absolute', bottom: '24px', display: 'flex', gap: '16px' }}>
          <button 
            className="btn-icon glass" 
            onClick={() => setActiveIdx(Math.max(0, activeIdx - 1))}
            disabled={activeIdx === 0}
            style={{ padding: '12px' }}
          >
            <ChevronLeft />
          </button>
          <button 
            className="btn-icon glass" 
            onClick={() => setActiveIdx(Math.min(presData.slides.length - 1, activeIdx + 1))}
            disabled={activeIdx === presData.slides.length - 1}
            style={{ padding: '12px' }}
          >
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="properties-panel">
        <div className="panel-section">
          <h4>Design System</h4>
          <div className="color-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
             <label>Decoration Style</label>
             <select 
               value={presData.designSystem.decorationStyle || 'none'}
               onChange={(e) => {
                 setPresData(prev => ({
                   ...prev,
                   designSystem: { ...prev.designSystem, decorationStyle: e.target.value }
                 }));
               }}
               style={{ width: '100%', padding: '4px', background: 'var(--bg-secondary)', color: 'var(--text)', border: '1px solid var(--border)' }}
             >
               <option value="blobs">Blobs</option>
               <option value="geometric">Geometric</option>
               <option value="waves">Waves</option>
               <option value="corporate-borders">Corporate Borders</option>
               <option value="minimal">Minimal</option>
               <option value="none">None</option>
             </select>
          </div>
          <div className="color-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px', marginTop: '12px' }}>
             <label>Font Mood</label>
             <select 
               value={presData.designSystem.fontMood || 'modern-sans'}
               onChange={(e) => {
                 setPresData(prev => ({
                   ...prev,
                   designSystem: { ...prev.designSystem, fontMood: e.target.value }
                 }));
               }}
               style={{ width: '100%', padding: '4px', background: 'var(--bg-secondary)', color: 'var(--text)', border: '1px solid var(--border)' }}
             >
               <option value="clean-modern">Clean Modern (Jakarta Sans)</option>
               <option value="premium-sans">Premium Sans (Poppins)</option>
               <option value="corporate-formal">Corporate Formal (Raleway)</option>
               <option value="modern-geometric">Modern Geometric (Outfit)</option>
               <option value="bold-impact">Bold Impact (Montserrat)</option>
               <option value="elegant-serif">Elegant Serif (Playfair)</option>
               <option value="tech-mono">Tech Mono (Space Grotesk)</option>
               <option value="playful-rounded">Playful Rounded (Nunito)</option>
             </select>
          </div>
        </div>

        <div className="panel-section">
          <h4>Colors (Editable)</h4>
          {Object.entries(presData.designSystem.colorPalette).map(([key, value]) => (
            <div className="color-row" key={key}>
              <label>{key}</label>
              <div className="color-swatch" style={{ backgroundColor: value }}>
                <input 
                  type="color" 
                  value={value.length === 7 ? value : '#000000'} 
                  onChange={(e) => handleColorChange(key, e.target.value)} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hidden container for PDF export containing ALL slides */}
      <div style={{ position: 'absolute', top: '-9999px', left: '-9999px', width: '1280px' }}>
        <div id="pdf-export-container">
          {presData.slides.map((slide, idx) => (
            <div key={idx} style={{ width: '1280px', height: '720px', pageBreakAfter: 'always', position: 'relative' }}>
               <div className="slide-canvas" style={{ width: '100%', height: '100%', borderRadius: 0, boxShadow: 'none' }}>
                 <SlidePreview slide={slide} designSystem={presData.designSystem} slideIndex={idx} totalSlides={presData.slides.length} />
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
