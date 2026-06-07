import React from 'react';
import { Sparkles, FileText, LayoutTemplate, Zap, ArrowRight, Wand2 } from 'lucide-react';
import { Button } from './ui/Button';

export default function LandingPage({ onNavigate }) {
  return (
    <div className="landing">
      <div className="landing-bg">
        <div className="orb"></div>
        <div className="orb"></div>
        <div className="orb"></div>
      </div>
      
      <div className="landing-content">
        <nav className="nav">
          <div className="nav-logo">
            <div className="logo-icon"><Sparkles size={24} color="#fff" /></div>
            SlideForge
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Button variant="secondary" size="sm" disabled>Paket Berbayar (Coming Soon)</Button>
            <Button variant="secondary" size="sm" disabled>Login (Coming Soon)</Button>
          </div>
        </nav>

        <main className="hero">
          <div className="hero-badge glass">
            <a href="https://instagram.com/asrulefen" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Wand2 size={16} /> powered by asrulefen
            </a>
          </div>
          
          <h1>
            Buat Presentasi Pro<br />
            Dalam <span className="gradient-text">Hitungan Detik</span>
          </h1>
          
          <p>
            Upload makalah, PDF, Word, atau cukup ketik topik. AI kami akan secara otomatis menghasilkan desain presentasi unik dan konten yang terstruktur siap pakai.
          </p>
          
          <div className="hero-actions">
            <Button size="lg" icon={<UploadIcon />} onClick={() => onNavigate('input')}>
              Upload Dokumen
            </Button>
            <Button variant="secondary" size="lg" icon={<EditIcon />} onClick={() => onNavigate('input')}>
              Mulai dari Prompt
            </Button>
          </div>
          
          <div style={{ marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
            *Paket Berbayar (Coming Soon) untuk hasil yang lebih optimal, design yang lebih advanced, dan editable.
          </div>
        </main>

        <section className="features">
          <div className="feature-card glass">
            <div className="feature-icon" style={{ background: 'rgba(108,92,231,0.2)', color: 'var(--accent)' }}>
              <Zap size={28} />
            </div>
            <h3>Sangat Cepat</h3>
            <p>Dari dokumen mentah menjadi presentasi siap pakai dalam waktu kurang dari satu menit berkat engine Gemini AI.</p>
          </div>
          
          <div className="feature-card glass">
            <div className="feature-icon" style={{ background: 'rgba(0,210,255,0.2)', color: 'var(--accent2)' }}>
              <LayoutTemplate size={28} />
            </div>
            <h3>100% Desain Unik</h3>
            <p>Tidak menggunakan template kaku. AI menganalisis topik Anda dan membuat design system yang sepenuhnya unik setiap kali generate.</p>
          </div>
          
          <div className="feature-card glass">
            <div className="feature-icon" style={{ background: 'rgba(248,87,166,0.2)', color: 'var(--accent3)' }}>
              <FileText size={28} />
            </div>
            <h3>Support PDF & Word</h3>
            <p>Tugas kuliah, paper, jurnal? Cukup drag-and-drop file Anda dan biarkan AI mengekstrak poin-poin pentingnya.</p>
          </div>
          
          <div className="feature-card glass">
            <div className="feature-icon" style={{ background: 'rgba(34,197,94,0.2)', color: '#22c55e' }}>
              <ArrowRight size={28} />
            </div>
            <h3>Export ke PDF</h3>
            <p>Download hasil presentasi Anda sebagai file PDF dengan desain resolusi tinggi yang siap untuk dibagikan atau dipresentasikan.</p>
          </div>
        </section>
      </div>
    </div>
  );
}

function UploadIcon() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>; }
function EditIcon() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>; }
