export function getBackgroundStyle(designSystem) {
  const { backgroundStyle, colorPalette } = designSystem;
  const { background, primary, secondary, gradientStart, gradientEnd } = colorPalette;

  switch (backgroundStyle) {
    case 'mesh-gradient':
      return {
        background: `radial-gradient(at 0% 0%, ${gradientStart}33 0px, transparent 50%),
                     radial-gradient(at 100% 100%, ${gradientEnd}33 0px, transparent 50%),
                     ${background}`
      };
    case 'geometric-dots':
      return {
        backgroundColor: background,
        backgroundImage: `radial-gradient(${primary}22 2px, transparent 2px)`,
        backgroundSize: '30px 30px'
      };
    case 'radial-glow':
      return {
        background: `radial-gradient(circle at center, ${primary}22 0%, ${background} 70%)`
      };
    case 'wave-lines':
      return {
        backgroundColor: background,
        backgroundImage: `repeating-linear-gradient(45deg, ${primary}11 0px, ${primary}11 2px, transparent 2px, transparent 10px)`
      };
    case 'constellation':
      return {
        backgroundColor: background,
        backgroundImage: `radial-gradient(circle at 20% 30%, ${primary}33 1px, transparent 1px),
                          radial-gradient(circle at 70% 60%, ${secondary}33 2px, transparent 2px),
                          radial-gradient(circle at 40% 80%, ${primary}22 1px, transparent 1px),
                          radial-gradient(circle at 80% 20%, ${secondary}22 1px, transparent 1px)`,
        backgroundSize: '100px 100px'
      };
    case 'aurora':
      return {
        background: `linear-gradient(135deg, ${background} 0%, ${background} 40%, ${gradientStart}44 60%, ${gradientEnd}44 80%, ${background} 100%)`
      };
    case 'neon-grid':
      return {
        backgroundColor: background,
        backgroundImage: `linear-gradient(transparent 95%, ${primary}33 95%), linear-gradient(90deg, transparent 95%, ${primary}33 95%)`,
        backgroundSize: '40px 40px'
      };
    case 'solid-dark':
    default:
      return { background: background };
  }
}

export function getFontFamily(fontMood) {
  switch (fontMood) {
    case 'elegant-serif':
      return { heading: '"Playfair Display", serif', body: '"Lora", serif' };
    case 'bold-impact':
      return { heading: '"Montserrat", sans-serif', body: '"Roboto", sans-serif' };
    case 'playful-rounded':
      return { heading: '"Nunito", sans-serif', body: '"DM Sans", sans-serif' };
    case 'tech-mono':
      return { heading: '"Space Grotesk", sans-serif', body: '"Inter", sans-serif' };
    case 'corporate-formal':
      return { heading: '"Raleway", sans-serif', body: '"Inter", sans-serif' };
    case 'modern-geometric':
      return { heading: '"Outfit", sans-serif', body: '"DM Sans", sans-serif' };
    case 'premium-sans':
      return { heading: '"Poppins", sans-serif', body: '"Inter", sans-serif' };
    case 'clean-modern':
    default:
      return { heading: '"Plus Jakarta Sans", sans-serif', body: '"Inter", sans-serif' };
  }
}
