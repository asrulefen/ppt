import pptxgen from 'pptxgenjs';
import html2pdf from 'html2pdf.js';

export async function exportToPPTX(presentation, title = 'Presentation') {
  const pptx = new pptxgen();
  pptx.author = 'SlideForge AI';
  pptx.company = 'SlideForge';
  pptx.title = title;
  pptx.layout = 'LAYOUT_16x9';

  const ds = presentation.designSystem;
  const colors = ds.colorPalette;

  const headingFont = 'Plus Jakarta Sans';
  const bodyFont = 'Inter';

  presentation.slides.forEach((slideData) => {
    const slide = pptx.addSlide();
    slide.background = { color: colors.background.replace('#', '') };

    // Simple decorations
    if (ds.decorationStyle !== 'none') {
       slide.addShape(pptx.ShapeType.rect, { 
         x: '0%', y: '0%', w: '100%', h: '2%', fill: { color: colors.primary.replace('#', '') } 
       });
       slide.addShape(pptx.ShapeType.rect, { 
        x: '0%', y: '98%', w: '100%', h: '2%', fill: { color: colors.accent1.replace('#', '') } 
      });
    }

    switch (slideData.type) {
      case 'title':
      case 'closing':
        slide.addText(slideData.title, {
          x: '10%', y: '35%', w: '80%', h: '25%',
          align: 'center', fontSize: 50, bold: true, color: colors.primary.replace('#', ''), fontFace: headingFont
        });
        if (slideData.subtitle) {
          slide.addText(slideData.subtitle, {
            x: '10%', y: '60%', w: '80%', h: '10%',
            align: 'center', fontSize: 24, color: colors.textSecondary.replace('#', ''), fontFace: bodyFont
          });
        }
        break;

      case 'content-cards':
        slide.addText(slideData.title, {
          x: '5%', y: '5%', w: '90%', h: '15%',
          fontSize: 36, bold: true, color: colors.primary.replace('#', ''), fontFace: headingFont
        });
        
        const cardCount = slideData.items?.length || 0;
        if (cardCount > 0) {
          const wPerCard = 80 / cardCount;
          slideData.items.forEach((item, i) => {
            const xPos = 10 + ((wPerCard + 5) * i);
            slide.addShape(pptx.ShapeType.roundRect, {
              x: `${xPos}%`, y: '30%', w: `${wPerCard}%`, h: '50%',
              fill: { color: colors.surface.replace('#', '') },
              rectRadius: 0.1
            });
            slide.addText(item.title, {
              x: `${xPos+2}%`, y: '35%', w: `${wPerCard-4}%`, h: '10%',
              fontSize: 20, bold: true, color: colors.primary.replace('#', ''), fontFace: headingFont
            });
            slide.addText(item.text, {
              x: `${xPos+2}%`, y: '45%', w: `${wPerCard-4}%`, h: '30%',
              fontSize: 16, color: colors.text.replace('#', ''), fontFace: bodyFont, valign: 'top'
            });
          });
        }
        break;

      case 'split':
        const isImgLeft = slideData.layout === 'text-right-image-left';
        slide.addText(slideData.title, {
          x: isImgLeft ? '55%' : '5%', y: '15%', w: '40%', h: '15%',
          fontSize: 32, bold: true, color: colors.primary.replace('#', ''), fontFace: headingFont
        });
        slide.addText(slideData.content, {
          x: isImgLeft ? '55%' : '5%', y: '30%', w: '40%', h: '20%',
          fontSize: 18, color: colors.text.replace('#', ''), fontFace: bodyFont, valign: 'top'
        });
        if (slideData.list) {
           const bulletPoints = slideData.list.map(text => ({ text, options: { bullet: true, breakLine: true } }));
           slide.addText(bulletPoints, {
            x: isImgLeft ? '55%' : '5%', y: '50%', w: '40%', h: '40%',
            fontSize: 18, color: colors.text.replace('#', ''), fontFace: bodyFont, valign: 'top'
          });
        }
        // Image placeholder box
        slide.addShape(pptx.ShapeType.rect, {
          x: isImgLeft ? '5%' : '55%', y: '15%', w: '40%', h: '70%',
          fill: { color: colors.surface.replace('#', '') }
        });
        slide.addText(`[Image: ${slideData.imageKeyword || 'placeholder'}]`, {
          x: isImgLeft ? '5%' : '55%', y: '15%', w: '40%', h: '70%',
          align: 'center', fontSize: 16, color: colors.textSecondary.replace('#', '')
        });
        break;

      case 'process':
        slide.addText(slideData.title, {
          x: '5%', y: '5%', w: '90%', h: '15%',
          align: 'center', fontSize: 36, bold: true, color: colors.primary.replace('#', ''), fontFace: headingFont
        });
        const stepsCount = slideData.steps?.length || 0;
        if (stepsCount > 0) {
          const wPerStep = 80 / stepsCount;
          slideData.steps.forEach((step, i) => {
            const xPos = 10 + ((wPerStep + 2) * i);
            slide.addShape(pptx.ShapeType.roundRect, {
              x: `${xPos}%`, y: '40%', w: '10%', h: '15%',
              fill: { color: (i%2===0 ? colors.primary : colors.accent2).replace('#', '') },
              rectRadius: 0.2
            });
            slide.addText(step.stepNumber, {
              x: `${xPos}%`, y: '40%', w: '10%', h: '15%',
              align: 'center', fontSize: 24, bold: true, color: colors.background.replace('#', ''), fontFace: headingFont
            });
            slide.addText(step.title, {
              x: `${xPos}%`, y: '60%', w: `${wPerStep}%`, h: '10%',
              fontSize: 18, bold: true, color: colors.text.replace('#', ''), fontFace: headingFont
            });
            slide.addText(step.text, {
              x: `${xPos}%`, y: '70%', w: `${wPerStep}%`, h: '20%',
              fontSize: 14, color: colors.textSecondary.replace('#', ''), fontFace: bodyFont, valign: 'top'
            });
          });
        }
        break;

      case 'stats':
         slide.addText(slideData.title, {
          x: '5%', y: '5%', w: '90%', h: '15%',
          align: 'center', fontSize: 36, bold: true, color: colors.primary.replace('#', ''), fontFace: headingFont
        });

        const statsCount = slideData.stats?.length || 0;
        if (statsCount > 0) {
          const wPerStat = 90 / statsCount;
          slideData.stats.forEach((stat, i) => {
            const xPos = 5 + (wPerStat * i);
            slide.addShape(pptx.ShapeType.roundRect, {
              x: `${xPos+2}%`, y: '30%', w: `${wPerStat-4}%`, h: '40%',
              fill: { color: colors.surface.replace('#', '') },
              rectRadius: 0.1
            });
            slide.addText(stat.value, {
              x: `${xPos}%`, y: '40%', w: `${wPerStat}%`, h: '20%',
              align: 'center', fontSize: 60, bold: true, color: colors.accent1.replace('#', ''), fontFace: headingFont
            });
            slide.addText(stat.label, {
              x: `${xPos}%`, y: '60%', w: `${wPerStat}%`, h: '15%',
              align: 'center', fontSize: 20, color: colors.text.replace('#', ''), fontFace: bodyFont
            });
          });
        }
        break;
        
      default:
         slide.addText(slideData.title || 'Slide', {
          x: '5%', y: '5%', w: '90%', h: '15%',
          fontSize: 36, bold: true, color: colors.primary.replace('#', ''), fontFace: headingFont
        });
        break;
    }

    if (slideData.notes) {
      slide.addNotes(slideData.notes);
    }
  });

  const safeTitle = title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  await pptx.writeFile({ fileName: `slideforge_${safeTitle}.pptx` });
}

export async function exportToPDF(elementId, title = 'Presentation') {
  const element = document.getElementById(elementId);
  if (!element) throw new Error('Preview element not found');

  const safeTitle = title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  const opt = {
    margin:       0,
    filename:     `slideforge_${safeTitle}.pdf`,
    image:        { type: 'jpeg', quality: 1 },
    html2canvas:  { scale: 2, useCORS: true, letterRendering: true, backgroundColor: null },
    jsPDF:        { unit: 'px', format: [1280, 720], orientation: 'landscape' },
    pagebreak:    { mode: ['css', 'legacy'] }
  };

  await html2pdf().set(opt).from(element).save();
}
