/* Pengaturan rumus LaTeX (MathJax).
   RUMUS_SANS = true : huruf dan angka dalam rumus memakai sans, seperti di Beamer.
   RUMUS_SANS = false: rumus memakai Computer Modern biasa (serif). */
const RUMUS_SANS = true;

window.MathJax = {
  tex: { inlineMath: [['\\(', '\\)']], displayMath: [['\\[', '\\]']], tags: 'ams' },
  options: { ignoreHtmlClass: '.*', processHtmlClass: 'arithmatex' },
  startup: {
    ready() {
      MathJax.startup.defaultReady();
      if (!RUMUS_SANS) return;
      const ganti = {
        'italic': 'sans-serif-italic',
        'normal': 'sans-serif',
        'bold': 'bold-sans-serif',
        'bold-italic': 'sans-serif-bold-italic'
      };
      MathJax.startup.document.inputJax[0].postFilters.add(({ data }) => {
        data.root.walkTree(n => {
          const isi = n.childNodes.map(c => c.text || '').join('');
          const fungsi = n.isKind('mo') && /^[A-Za-z\s\u2006\u00A0]{2,}$/.test(isi);   // det, lim, max
          if (!fungsi && !n.isKind('mi') && !n.isKind('mn') && !n.isKind('mtext')) return;
          if (/[^\x20-\x7E\u0393-\u03A9]/.test(isi)) return;   // huruf Yunani kecil tetap, sama seperti Beamer
          const baru = ganti[n.attributes.get('mathvariant')];
          if (baru) n.attributes.set('mathvariant', baru);
        });
      });
    }
  }
};
