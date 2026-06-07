import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import InputPage from './components/InputPage';
import GeneratingPage from './components/GeneratingPage';
import EditorPage from './components/EditorPage';
import { parseFile, truncateText } from './services/fileParser';
import { generatePresentation, regenerateDesignOnly } from './services/geminiService';

function App() {
  const [view, setView] = useState('landing'); // landing, input, generating, editor
  const [presentation, setPresentation] = useState(null);
  const [error, setError] = useState(null);

  const handleNavigate = (newView) => {
    setView(newView);
    setError(null);
  };

  const handleStartGenerate = async (config) => {
    setView('generating');
    setError(null);
    try {
      let documentText = '';
      
      if (config.file) {
        documentText = await parseFile(config.file);
        documentText = truncateText(documentText);
      }
      
      const combinedInput = `
        ${config.prompt ? `USER INSTRUCTIONS:\n${config.prompt}\n\n` : ''}
        ${documentText ? `DOCUMENT CONTENT:\n${documentText}` : ''}
      `.trim();

      const presData = await generatePresentation(
        combinedInput, 
        config.styleHint, 
        config.slideCount, 
        config.language
      );
      
      setPresentation(presData);
      setView('editor');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Terjadi kesalahan saat memproses data.');
      setView('input');
    }
  };

  const handleRegenerateDesign = async (currentData) => {
    try {
      const newData = await regenerateDesignOnly(currentData);
      return newData;
    } catch (err) {
      console.error(err);
      throw new Error('Gagal membuat desain baru. Silakan coba lagi.');
    }
  };

  return (
    <div className="app-container">
      {error && (
        <div className="toast toast-error">
          {error}
          <button onClick={() => setError(null)} style={{ marginLeft: '12px', background: 'transparent', color: 'inherit', border: 'none', cursor: 'pointer' }}>✕</button>
        </div>
      )}

      {view === 'landing' && <LandingPage onNavigate={handleNavigate} />}
      {view === 'input' && <InputPage onNavigate={handleNavigate} onStartGenerate={handleStartGenerate} />}
      {view === 'generating' && <GeneratingPage />}
      {view === 'editor' && presentation && (
        <EditorPage 
          presentation={presentation} 
          onRegenerateDesign={handleRegenerateDesign}
        />
      )}
    </div>
  );
}

export default App;
