import React from 'react';
import { getFontFamily } from '../../services/slideRenderer';

// === CONTRAST HELPER ===
function getContrastColor(hexColor) {
  if (!hexColor) return '#ffffff';
  const hex = hexColor.replace('#', '');
  if (hex.length !== 6 && hex.length !== 3) return '#ffffff';
  const r = parseInt(hex.length === 3 ? hex[0] + hex[0] : hex.substr(0, 2), 16);
  const g = parseInt(hex.length === 3 ? hex[1] + hex[1] : hex.substr(2, 2), 16);
  const b = parseInt(hex.length === 3 ? hex[2] + hex[2] : hex.substr(4, 2), 16);
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return (yiq >= 128) ? '#0f172a' : '#ffffff';
}

function hexToRgba(hex, alpha = 1) {
  if (!hex) return `rgba(0,0,0,${alpha})`;
  const h = hex.replace('#', '');
  const r = parseInt(h.substr(0, 2), 16);
  const g = parseInt(h.substr(2, 2), 16);
  const b = parseInt(h.substr(4, 2), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// === PER-SLIDE BACKGROUND PATTERNS ===
// Each slide gets a unique visual treatment so NO slide looks the same
const bgPatterns = [
  // 0: Title — full primary gradient
  (c) => ({ background: `linear-gradient(135deg, ${c.primary}, ${c.secondary})` }),
  // 1: Light with subtle accent corner glow
  (c) => ({ background: `radial-gradient(ellipse at top right, ${hexToRgba(c.accent1, 0.12)}, ${c.background} 60%)` }),
  // 2: Surface color with left subtle stripe
  (c) => ({ background: `linear-gradient(90deg, ${hexToRgba(c.primary, 0.1)} 6px, ${c.surface} 6px)` }),
  // 3: Gradient mesh background
  (c) => ({ background: `radial-gradient(at 0% 0%, ${hexToRgba(c.accent1, 0.15)} 0px, transparent 50%), radial-gradient(at 100% 100%, ${hexToRgba(c.secondary, 0.15)} 0px, transparent 50%), ${c.background}` }),
  // 4: Subtle bottom bar
  (c) => ({ background: `linear-gradient(0deg, ${hexToRgba(c.accent1, 0.15)} 5px, ${c.background} 5px)` }),
  // 5: Clean background with top subtle bar
  (c) => ({ background: `linear-gradient(180deg, ${hexToRgba(c.primary, 0.15)} 8px, ${c.background} 8px)` }),
  // 6: Diagonal split with surface (safe contrast)
  (c) => ({ background: `linear-gradient(135deg, ${c.surface} 35%, ${c.background} 35%)` }),
  // 7: Closing — secondary gradient
  (c) => ({ background: `linear-gradient(135deg, ${c.secondary}, ${c.primary})` }),
];

export function SlidePreview({ slide, designSystem, slideIndex = 0, totalSlides = 1 }) {
  const { colorPalette, fontMood, decorationStyle, imageStyle } = designSystem || {};

  const colors = colorPalette || {
    primary: '#1e40af', secondary: '#3b82f6', accent1: '#f97316', accent2: '#06b6d4',
    background: '#f8fafc', surface: '#ffffff', text: '#0f172a', textSecondary: '#64748b'
  };
  const fonts = getFontFamily(fontMood);

  // === DYNAMIC BACKGROUND PER SLIDE ===
  let bgStyle;
  const isTitle = slide.type === 'title' || slideIndex === 0;
  const isClosing = slide.type === 'closing' || slideIndex === totalSlides - 1;

  if (isTitle) {
    bgStyle = bgPatterns[0](colors);
  } else if (isClosing) {
    bgStyle = bgPatterns[7](colors);
  } else {
    // Cycle through inner patterns (1-6) for content slides
    const patternIdx = ((slideIndex - 1) % 6) + 1;
    bgStyle = bgPatterns[patternIdx](colors);
  }

  // Detect if the dominant bg is dark or light for text contrast
  const dominantBg = isTitle ? colors.primary : isClosing ? colors.secondary : colors.background;
  const activeText = getContrastColor(dominantBg);
  const surfaceText = getContrastColor(colors.surface);
  const titleColor = isTitle || isClosing ? getContrastColor(dominantBg) : colors.primary;

  const containerStyle = {
    ...bgStyle,
    color: activeText,
    fontFamily: fonts.body
  };

  const titleStyle = {
    fontFamily: fonts.heading,
    color: titleColor,
    textTransform: 'none',
    letterSpacing: '-0.5px'
  };

  const getImageUrl = (keyword) => {
    if (!keyword) return null;
    const cleanKeyword = keyword.replace(/[^a-zA-Z0-9\s]/g, '').trim().split(' ')[0] || 'office';
    const safeKeyword = encodeURIComponent(cleanKeyword + ' professional');
    return `https://image.pollinations.ai/prompt/${safeKeyword}?width=800&height=600&nologo=true`;
  };

  const handleImageError = (e) => {
    e.target.onerror = null; // Prevent infinite loop
    e.target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80'; // Reliable fallback image
  };

  const getImageClass = () => {
    if (imageStyle === 'circle') return 'image-circle';
    if (imageStyle === 'capsule') return 'image-capsule';
    if (imageStyle === 'square') return '';
    return 'image-rounded';
  };

  // === PER-SLIDE DECORATIONS (different position/shape per slide) ===
  const renderDecorations = () => {
    if (decorationStyle === 'none' || decorationStyle === 'minimal') {
      // Minimal: just a subtle dot pattern in one corner, varying per slide
      if (decorationStyle === 'minimal') {
        const positions = [
          { top: '20px', right: '20px' },
          { bottom: '20px', left: '20px' },
          { top: '20px', left: '20px' },
          { bottom: '20px', right: '20px' },
        ];
        const pos = positions[slideIndex % positions.length];
        return (
          <div style={{
            position: 'absolute', width: '120px', height: '120px', ...pos,
            backgroundImage: `radial-gradient(${hexToRgba(colors.primary, 0.2)} 2px, transparent 2px)`,
            backgroundSize: '14px 14px', zIndex: 0
          }} />
        );
      }
      return null;
    }

    // Rotate decoration positions per slide so no two look the same
    const decoVariant = slideIndex % 4;

    if (decorationStyle === 'blobs') {
      const blobConfigs = [
        [{ w: 300, h: 300, t: -80, l: -80, c: colors.accent1 }, { w: 250, h: 250, b: -60, r: -60, c: colors.accent2 }],
        [{ w: 350, h: 350, t: -100, r: -100, c: colors.secondary }, { w: 200, h: 200, b: -50, l: 40, c: colors.accent1 }],
        [{ w: 280, h: 280, b: -100, r: 60, c: colors.accent2 }, { w: 220, h: 220, t: 30, l: -80, c: colors.primary }],
        [{ w: 400, h: 400, t: -150, l: 200, c: colors.accent1 }, { w: 180, h: 180, b: 20, r: -40, c: colors.secondary }],
      ];
      const blobs = blobConfigs[decoVariant];
      return (
        <>
          {blobs.map((b, i) => (
            <div key={i} className="shape-blob" style={{
              backgroundColor: b.c, width: b.w + 'px', height: b.h + 'px',
              top: b.t !== undefined ? b.t + 'px' : undefined,
              bottom: b.b !== undefined ? b.b + 'px' : undefined,
              left: b.l !== undefined ? b.l + 'px' : undefined,
              right: b.r !== undefined ? b.r + 'px' : undefined,
            }} />
          ))}
        </>
      );
    }

    if (decorationStyle === 'geometric') {
      const geoConfigs = [
        <>
          <div style={{ position: 'absolute', width: '140px', height: '140px', top: '20px', right: '20px', backgroundImage: `radial-gradient(${hexToRgba(colors.primary, 0.15)} 2px, transparent 2px)`, backgroundSize: '12px 12px', zIndex: 0 }} />
          <div style={{ position: 'absolute', width: '80px', height: '80px', bottom: '30px', left: '30px', border: `6px solid ${hexToRgba(colors.accent1, 0.2)}`, borderRadius: '16px', transform: 'rotate(15deg)', zIndex: 0 }} />
        </>,
        <>
          <div style={{ position: 'absolute', width: '100px', height: '100px', top: '-20px', left: '-20px', border: `6px solid ${hexToRgba(colors.accent2, 0.2)}`, borderRadius: '50%', zIndex: 0 }} />
          <div style={{ position: 'absolute', width: '180px', height: '180px', bottom: '20px', right: '20px', backgroundImage: `radial-gradient(${hexToRgba(colors.secondary, 0.1)} 2px, transparent 2px)`, backgroundSize: '14px 14px', zIndex: 0 }} />
        </>,
        <>
          <div style={{ position: 'absolute', width: '60px', height: '60px', top: '20px', right: '30px', backgroundColor: hexToRgba(colors.accent1, 0.1), borderRadius: '12px', transform: 'rotate(45deg)', zIndex: 0 }} />
          <div style={{ position: 'absolute', width: '120px', height: '120px', bottom: '-30px', left: '-30px', border: `4px dashed ${hexToRgba(colors.primary, 0.2)}`, borderRadius: '50%', zIndex: 0 }} />
        </>,
        <>
          <div style={{ position: 'absolute', width: '200px', height: '4px', top: '30px', right: '30px', background: `linear-gradient(90deg, ${hexToRgba(colors.accent1, 0.2)}, transparent)`, zIndex: 0 }} />
          <div style={{ position: 'absolute', width: '4px', height: '150px', bottom: '30px', left: '30px', background: `linear-gradient(180deg, ${hexToRgba(colors.accent2, 0.2)}, transparent)`, zIndex: 0 }} />
        </>,
      ];
      return geoConfigs[decoVariant];
    }

    if (decorationStyle === 'waves') {
      const waveColors = [
        [colors.primary, colors.accent1],
        [colors.secondary, colors.accent2],
        [colors.accent1, colors.primary],
        [colors.accent2, colors.secondary],
      ];
      const [c1, c2] = waveColors[decoVariant];
      return (
        <svg viewBox="0 0 1440 320" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', zIndex: 0, opacity: 0.7 }}>
          <path fill={c1} fillOpacity="0.4" d="M0,256L48,229.3C96,203,192,149,288,154.7C384,160,480,224,576,218.7C672,213,768,139,864,128C960,117,1056,171,1152,197.3C1248,224,1344,224,1392,224L1440,224L1440,320L0,320Z" />
          <path fill={c2} fillOpacity="0.8" d="M0,128L48,144C96,160,192,192,288,197.3C384,203,480,181,576,144C672,107,768,53,864,42.7C960,32,1056,64,1152,90.7C1248,117,1344,139,1392,149.3L1440,160L1440,320L0,320Z" />
        </svg>
      );
    }

    if (decorationStyle === 'corporate-borders') {
      const borderConfigs = [
        <>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '8px', background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent1})`, zIndex: 0 }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '4px', background: colors.primary, zIndex: 0 }} />
        </>,
        <>
          <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '8px', background: `linear-gradient(180deg, ${colors.primary}, ${colors.secondary})`, zIndex: 0 }} />
          <div style={{ position: 'absolute', bottom: 0, right: 0, width: 0, height: 0, borderBottom: `120px solid ${hexToRgba(colors.primary, 0.15)}`, borderLeft: '120px solid transparent', zIndex: 0 }} />
        </>,
        <>
          <div style={{ position: 'absolute', top: 0, left: 0, width: 0, height: 0, borderTop: `100px solid ${colors.primary}`, borderRight: '100px solid transparent', zIndex: 0 }} />
          <div style={{ position: 'absolute', bottom: 0, right: 0, width: 0, height: 0, borderBottom: `80px solid ${colors.accent1}`, borderLeft: '80px solid transparent', zIndex: 0 }} />
        </>,
        <>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: colors.primary, zIndex: 0 }} />
          <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '6px', background: colors.accent2, zIndex: 0 }} />
        </>,
      ];
      return borderConfigs[decoVariant];
    }

    return null;
  };

  // === SLIDE CONTENT RENDERERS ===
  const renderContent = () => {
    const slideType = slide.type || 'content-cards';

    switch (slideType) {
      case 'title':
        return (
          <div className="slide-content layout-split">
            <div style={{ flex: 1.2 }}>
              <div style={{ width: '60px', height: '6px', background: colors.accent1, borderRadius: '3px', marginBottom: '24px' }} />
              <h1 className="canva-title" style={{ ...titleStyle, fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.05 }} suppressContentEditableWarning={true} contentEditable="plaintext-only">
                {slide.title}
              </h1>
              {slide.subtitle && (
                <p className="canva-subtitle" style={{ color: hexToRgba(activeText, 0.75), marginTop: '20px', fontSize: '1.2rem' }} suppressContentEditableWarning={true} contentEditable="plaintext-only">
                  {slide.subtitle}
                </p>
              )}
            </div>
            {slide.imageKeyword && (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                <img src={getImageUrl(slide.imageKeyword)} alt="" className={getImageClass()} onError={handleImageError} />
              </div>
            )}
          </div>
        );

      case 'content-cards':
        return (
          <div className="slide-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
              <div style={{ width: '50px', height: '5px', background: colors.accent1, borderRadius: '3px' }} />
              <h2 className="canva-title" style={{ ...titleStyle, margin: 0 }} suppressContentEditableWarning={true} contentEditable="plaintext-only">{slide.title}</h2>
            </div>
            {slide.subtitle && <p className="canva-subtitle" style={{ color: hexToRgba(activeText, 0.65), marginBottom: '20px', paddingLeft: '66px' }} suppressContentEditableWarning={true} contentEditable="plaintext-only">{slide.subtitle}</p>}

            <div className="cards-grid">
              {slide.items?.map((item, i) => (
                <div key={i} className="canva-card" style={{
                  backgroundColor: colors.surface,
                  borderLeft: `4px solid ${i % 2 === 0 ? colors.accent1 : colors.accent2}`,
                  borderRadius: '8px',
                }}>
                  <h4 style={{ color: surfaceText, fontFamily: fonts.heading, fontWeight: 700, fontSize: '1.1rem' }} suppressContentEditableWarning={true} contentEditable="plaintext-only">{item.title}</h4>
                  <p style={{ color: hexToRgba(surfaceText, 0.7), fontSize: '0.95rem', lineHeight: 1.5 }} suppressContentEditableWarning={true} contentEditable="plaintext-only">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'split': {
        const isImageLeft = slide.layout === 'text-right-image-left';
        const imgBlock = slide.imageKeyword ? (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            <img src={getImageUrl(slide.imageKeyword)} alt="" className={getImageClass()} />
          </div>
        ) : <div />;

        const textBlock = (
          <div style={{ flex: 1 }}>
            <div style={{ width: '50px', height: '5px', background: colors.accent1, borderRadius: '3px', marginBottom: '16px' }} />
            <h2 className="canva-title" style={titleStyle} suppressContentEditableWarning={true} contentEditable="plaintext-only">{slide.title}</h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '24px', lineHeight: 1.7, color: hexToRgba(activeText, 0.85) }} suppressContentEditableWarning={true} contentEditable="plaintext-only">{slide.content}</p>
            {slide.list && slide.list.map((li, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '6px', backgroundColor: hexToRgba(colors.accent1, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: colors.accent1, fontWeight: 700, fontSize: '12px' }}>
                  {i + 1}
                </div>
                <span style={{ fontSize: '1rem', color: activeText }} suppressContentEditableWarning={true} contentEditable="plaintext-only">{li}</span>
              </div>
            ))}
          </div>
        );

        return (
          <div className="slide-content layout-split">
            {isImageLeft ? imgBlock : textBlock}
            {isImageLeft ? textBlock : imgBlock}
          </div>
        );
      }

      case 'process':
        return (
          <div className="slide-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px', justifyContent: 'center' }}>
              <div style={{ width: '40px', height: '4px', background: colors.accent1, borderRadius: '2px' }} />
              <h2 className="canva-title" style={{ ...titleStyle, textAlign: 'center', margin: 0 }} suppressContentEditableWarning={true} contentEditable="plaintext-only">{slide.title}</h2>
              <div style={{ width: '40px', height: '4px', background: colors.accent1, borderRadius: '2px' }} />
            </div>
            <div className="process-container" style={{ marginTop: '32px' }}>
              {slide.steps?.map((step, i) => (
                <div key={i} className="process-step" style={{ textAlign: 'center' }}>
                  <div className="step-number" style={{
                    background: `linear-gradient(135deg, ${i % 2 === 0 ? colors.primary : colors.accent1}, ${i % 2 === 0 ? colors.secondary : colors.accent2})`,
                    color: '#fff',
                    boxShadow: `0 8px 24px ${hexToRgba(colors.primary, 0.3)}`
                  }} suppressContentEditableWarning={true} contentEditable="plaintext-only">
                    {step.stepNumber}
                  </div>
                  <h4 style={{ color: activeText, fontFamily: fonts.heading, fontWeight: 700 }} suppressContentEditableWarning={true} contentEditable="plaintext-only">{step.title}</h4>
                  <p style={{ color: hexToRgba(activeText, 0.65), fontSize: '0.9rem' }} suppressContentEditableWarning={true} contentEditable="plaintext-only">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'stats':
        return (
          <div className="slide-content" style={{ justifyContent: 'center' }}>
            <h2 className="canva-title" style={{ ...titleStyle, textAlign: 'center' }} suppressContentEditableWarning={true} contentEditable="plaintext-only">{slide.title}</h2>
            <div className="stats-cards">
              {slide.stats?.map((stat, i) => (
                <div key={i} className="stat-card" style={{
                  backgroundColor: colors.surface,
                  borderTop: `4px solid ${i % 2 === 0 ? colors.primary : colors.accent1}`,
                }}>
                  <div className="stat-value" style={{ color: colors.primary, fontFamily: fonts.heading }} suppressContentEditableWarning={true} contentEditable="plaintext-only">{stat.value}</div>
                  <div className="stat-label" style={{ color: hexToRgba(surfaceText, 0.7), textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }} suppressContentEditableWarning={true} contentEditable="plaintext-only">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'closing':
        return (
          <div className="slide-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <div style={{ width: '80px', height: '6px', background: colors.accent1, borderRadius: '3px', marginBottom: '32px' }} />
            <h1 className="canva-title" style={{ ...titleStyle, fontSize: 'clamp(3rem, 6vw, 5rem)', color: activeText }} suppressContentEditableWarning={true} contentEditable="plaintext-only">
              {slide.title}
            </h1>
            {slide.subtitle && (
              <p className="canva-subtitle" style={{ color: hexToRgba(activeText, 0.7), fontSize: '1.5rem', marginTop: '20px' }} suppressContentEditableWarning={true} contentEditable="plaintext-only">
                {slide.subtitle}
              </p>
            )}
            {slide.imageKeyword && (
              <div style={{ marginTop: '30px', width: '200px' }}>
                <img src={getImageUrl(slide.imageKeyword)} alt="" className={getImageClass()} onError={handleImageError} style={{ maxHeight: '180px' }} />
              </div>
            )}
          </div>
        );

      default:
        return (
          <div className="slide-content">
            <h2 className="canva-title" style={titleStyle} suppressContentEditableWarning={true} contentEditable="plaintext-only">{slide.title}</h2>
          </div>
        );
    }
  };

  return (
    <div className="slide-bg" style={containerStyle}>
      {renderDecorations()}
      {renderContent()}
    </div>
  );
}
