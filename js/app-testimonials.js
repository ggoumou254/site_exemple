// Testimonianze: frecce + pallini (mobile) con CSS iniettato
(function(){
  'use strict';

  function injectStyles(){
    if (document.getElementById('testi-style')) return;
    const style = document.createElement('style');
    style.id = 'testi-style';
    style.textContent = `
/* layout base */
.testimonials { position: relative; padding: 40px 0 16px; }
.testi-wrap { position: relative; }
.testi-scroller { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 4px 4px 12px; -webkit-overflow-scrolling: touch; }
.testi-scroller::-webkit-scrollbar { height: 8px; }
.testi-scroller::-webkit-scrollbar-thumb { background: rgba(0,0,0,.15); border-radius: 999px; }
html[data-theme="dark"] .testi-scroller::-webkit-scrollbar-thumb { background: rgba(255,255,255,.18); }

/* card eleganti */
.testi-card { min-width: min(90%, 520px); scroll-snap-align: start; background: #ffffff; border: 1px solid #e6edf3; border-radius: 18px; padding: 18px; box-shadow: 0 10px 24px rgba(0,0,0,.10); position: relative; color: inherit; }
html[data-theme="dark"] .testi-card { background: linear-gradient(180deg, rgba(255,255,255,.10), rgba(255,255,255,.04)); border: 1px solid rgba(255,255,255,.18); box-shadow: 0 10px 24px rgba(0,0,0,.25); }
.testi-card::before { content: '“'; position: absolute; top: -10px; left: 16px; font-size: 56px; line-height: 1; opacity: .10; color: currentColor; pointer-events: none; }

.testi-head { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
.testi-avatar { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(0,0,0,.06); box-shadow: 0 6px 18px rgba(0,0,0,.12); }
html[data-theme="dark"] .testi-avatar { border-color: rgba(255,255,255,.35); }
.testi-meta { display: flex; flex-direction: column; gap: 2px; }
.testi-meta span { font-size: 13px; color: var(--muted, #475569); }
.stars i { color: var(--star, #f4c430); margin-right: 2px; }

.testi-card blockquote { margin: 8px 0 0; font-size: clamp(15px, 1.7vw, 16.5px); line-height: 1.6; }

/* frecce + pallini (solo mobile) */
.testi-arrow { position: absolute; top: 50%; transform: translateY(-50%); width: 38px; height: 38px; border: none; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; background: rgba(0,0,0,.6); color: #fff; box-shadow: 0 6px 16px rgba(0,0,0,.25); z-index: 1; }
html[data-theme="dark"] .testi-arrow { background: rgba(255,255,255,.2); color: #fff; }
.testi-arrow.prev { left: -8px; }
.testi-arrow.next { right: -8px; }

.testi-dots { display: flex; justify-content: center; gap: 8px; margin-top: 12px; }
.testi-dot { width: 8px; height: 8px; border-radius: 999px; background: rgba(0,0,0,.25); border: none; }
html[data-theme="dark"] .testi-dot { background: rgba(255,255,255,.35); }
.testi-dot.active { width: 20px; background: var(--accent, #00d3a7); }

/* da tablet in su: griglia pulita, niente frecce/pallini */
@media (min-width: 768px) {
  .testi-scroller { display: grid; grid-template-columns: repeat(2, 1fr); overflow: visible; }
  .testi-card { min-width: auto; }
  .testi-arrow, .testi-dots { display: none; }
}
@media (min-width: 1200px) {
  .testi-scroller { grid-template-columns: repeat(3, 1fr); }
}
    `;
    document.head.appendChild(style);
  }

  function init(){
    const wrap = document.querySelector('.testi-wrap');
    const scroller = document.querySelector('.testi-scroller');
    const items = scroller ? Array.from(scroller.children) : [];
    if (!wrap || !scroller || items.length <= 1) return;

    injectStyles();

    const prev = wrap.querySelector('.testi-arrow.prev');
    const next = wrap.querySelector('.testi-arrow.next');
    const dotsContainer = document.querySelector('.testi-dots');
    if (!dotsContainer) return;

    // pallini
    dotsContainer.innerHTML = '';
    items.forEach((_, i) => {
      const b = document.createElement('button');
      b.className = 'testi-dot' + (i === 0 ? ' active' : '');
      b.type = 'button';
      b.setAttribute('aria-label', 'Vai alla testimonianza ' + (i+1));
      b.addEventListener('click', () => scrollToIndex(i));
      dotsContainer.appendChild(b);
    });
    const dots = Array.from(dotsContainer.children);

    function indexFromScroll(){
      const left = scroller.scrollLeft;
      let bestI = 0, bestDist = Infinity;
      items.forEach((el, i) => {
        const dist = Math.abs(left - (el.offsetLeft - scroller.offsetLeft));
        if (dist < bestDist) { bestDist = dist; bestI = i; }
      });
      return bestI;
    }

    function updateDots(){
      const i = indexFromScroll();
      dots.forEach((d, di) => d.classList.toggle('active', di === i));
    }

    function scrollToIndex(i){
      if (i < 0) i = 0;
      if (i > items.length - 1) i = items.length - 1;
      const left = items[i].offsetLeft - scroller.offsetLeft;
      scroller.scrollTo({ left, behavior: 'smooth' });
    }

    prev && prev.addEventListener('click', () => scrollToIndex(indexFromScroll() - 1));
    next && next.addEventListener('click', () => scrollToIndex(indexFromScroll() + 1));

    scroller.addEventListener('scroll', () => {
      if (window.matchMedia('(min-width: 768px)').matches) return; // in griglia non servono
      window.requestAnimationFrame(updateDots);
    });

    // stato iniziale + gestione breakpoint
    updateDots();
    const mql = window.matchMedia('(min-width: 768px)');
    function toggleControls(){
      const show = !mql.matches;
      if (prev) prev.style.display = show ? '' : 'none';
      if (next) next.style.display = show ? '' : 'none';
      dotsContainer.style.display = show ? '' : 'none';
    }
    toggleControls();
    mql.addEventListener('change', toggleControls);
  }

  window.addEventListener('DOMContentLoaded', init);
})();
