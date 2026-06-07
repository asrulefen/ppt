import React, { useEffect, useState } from 'react';
import { LoadingSpinner } from './ui/LoadingSpinner';

export default function GeneratingPage() {
  const [step, setStep] = useState(0);
  const steps = [
    'Membaca dokumen...',
    'Menganalisis poin-poin penting...',
    'Merancang struktur presentasi...',
    'Membuat desain unik dari AI...',
    'Finalisasi slide...'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep(s => (s < steps.length - 1 ? s + 1 : s));
    }, 3000);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className="generating-page">
      <LoadingSpinner />
      <h2>AI Sedang Bekerja</h2>
      <p className="gen-sub">Tunggu sebentar, kami sedang menyiapkan presentasi terbaik untuk Anda.</p>
      
      <div className="progress-steps">
        {steps.map((text, i) => (
          <div key={i} className={`progress-step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
            {text}
          </div>
        ))}
      </div>
    </div>
  );
}
