(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rail = document.querySelector('[data-sheet-progress]');

  function updateRail() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (rail) rail.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max))})`;
  }
  window.addEventListener('scroll', updateRail, { passive: true });
  updateRail();

  if (!prefersReduced && window.Lenis && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    const lenis = new window.Lenis({ duration: 1.0, smoothWheel: true });
    lenis.on('scroll', window.ScrollTrigger.update);
    window.gsap.ticker.add((t) => lenis.raf(t * 1000));
    window.gsap.ticker.lagSmoothing(0);

    document.querySelectorAll('[data-sheet-reveal]').forEach((el) => {
      window.gsap.from(el, {
        y: 18,
        opacity: 0,
        duration: 0.72,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      });
    });
  }

  // Broadsheet Tape Player
  const tapeWrap = document.querySelector('[data-tape-player]');
  if (tapeWrap) {
    const audio = tapeWrap.querySelector('audio');
    const btn = tapeWrap.querySelector('[data-tape-btn]');
    const glyph = tapeWrap.querySelector('.tape-glyph');
    const label = tapeWrap.querySelector('[data-tape-label]');
    const range = tapeWrap.querySelector('.tape-range');
    const clock = tapeWrap.querySelector('[data-tape-clock]');

    function fmt(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      return `0:${String(s).padStart(2, '0')}`;
    }

    audio.addEventListener('loadedmetadata', () => {
      if (isFinite(audio.duration)) {
        range.max = String(audio.duration);
        range.disabled = false;
        clock.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
      }
    });

    audio.addEventListener('timeupdate', () => {
      range.value = String(audio.currentTime);
      const d = isFinite(audio.duration) ? audio.duration : 14;
      clock.textContent = `${fmt(audio.currentTime)} / ${fmt(d)}`;
    });

    range.addEventListener('input', () => {
      audio.currentTime = Number(range.value);
    });

    btn.addEventListener('click', async () => {
      if (audio.paused) {
        await audio.play();
        btn.setAttribute('aria-pressed', 'true');
        glyph.textContent = '❚❚';
        label.textContent = 'Playing Field Recording 01 · Vinh Phú Hall';
        range.disabled = false;
      } else {
        audio.pause();
        btn.setAttribute('aria-pressed', 'false');
        glyph.textContent = '▶';
        label.textContent = 'Paused Field Recording 01 · Resume';
      }
    });

    audio.addEventListener('ended', () => {
      btn.setAttribute('aria-pressed', 'false');
      glyph.textContent = '▶';
      label.textContent = 'Play Field Recording 01 · Inside the Vinh Phú Hall';
    });
  }

  // Modal zoom
  const modal = document.querySelector('.photo-modal');
  const mImg = modal ? modal.querySelector('img') : null;
  const mCap = modal ? modal.querySelector('[data-modal-caption]') : null;
  const mClose = modal ? modal.querySelector('[data-modal-close]') : null;

  document.querySelectorAll('[data-photo-zoom]').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (!modal || !mImg || !mCap) return;
      e.preventDefault();
      mImg.src = a.getAttribute('href');
      const img = a.querySelector('img');
      mImg.alt = img ? img.alt : '';
      mCap.textContent = a.dataset.caption || '';
      modal.showModal();
    });
  });

  if (mClose && modal) {
    mClose.addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });
  }
})();
