(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('[data-cinema-header]');
  const progressBar = document.querySelector('[data-progress-bar]');

  // Header state & scroll progress
  function updateProgress() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
    if (header) header.classList.toggle('is-solid', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Smooth scroll via Lenis + GSAP choreography when motion is allowed
  if (!prefersReduced && window.Lenis && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    const lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', window.ScrollTrigger.update);
    window.gsap.ticker.add((time) => lenis.raf(time * 1000));
    window.gsap.ticker.lagSmoothing(0);

    // Gentle optical zoom pull on cinema backdrop during first scroll
    window.gsap.to('.hero-video', {
      scale: 1.09,
      ease: 'none',
      scrollTrigger: {
        trigger: '.cinema-hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    document.querySelectorAll('[data-cinema-reveal]').forEach((el) => {
      window.gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });
  }

  // Hero Audio Curtain with Canvas waveform contour
  const curtain = document.querySelector('[data-cinema-audio]');
  if (curtain) {
    const audio = curtain.querySelector('audio');
    const toggleBtn = curtain.querySelector('[data-audio-toggle]');
    const labelEl = curtain.querySelector('[data-audio-label]');
    const scrub = curtain.querySelector('.sound-scrub');
    const timecode = curtain.querySelector('[data-timecode]');
    const canvas = curtain.querySelector('.sound-wave');
    const ctx = canvas ? canvas.getContext('2d') : null;

    let audioCtx = null;
    let analyser = null;
    let dataArray = null;
    let rafId = null;

    function fmt(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      return `00:${String(s).padStart(2, '0')}`;
    }

    function ensureAnalyser() {
      if (analyser || !window.AudioContext) return;
      try {
        audioCtx = new window.AudioContext();
        const src = audioCtx.createMediaElementSource(audio);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        dataArray = new Uint8Array(analyser.frequencyBinCount);
        src.connect(analyser);
        analyser.connect(audioCtx.destination);
      } catch (_) {
        analyser = null;
      }
    }

    function drawWave(playing) {
      if (!ctx || !canvas) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const bars = 46;
      const gap = w / bars;
      const t = performance.now() * 0.004;

      if (playing && analyser && dataArray) {
        analyser.getByteFrequencyData(dataArray);
      }

      for (let i = 0; i < bars; i++) {
        let amp = 0.14 + 0.08 * Math.sin(i * 0.55);
        if (playing) {
          if (analyser && dataArray) {
            const val = dataArray[i % dataArray.length] / 255;
            amp = Math.max(0.16, val * 0.92);
          } else {
            amp = 0.25 + 0.55 * Math.abs(Math.sin(t + i * 0.42));
          }
        }
        const barH = Math.max(3, amp * (h - 6));
        const x = i * gap + gap * 0.25;
        const y = (h - barH) / 2;
        ctx.fillStyle = playing ? '#d6984b' : 'rgba(243, 237, 226, 0.34)';
        ctx.fillRect(x, y, Math.max(2, gap * 0.45), barH);
      }

      if (playing) {
        rafId = requestAnimationFrame(() => drawWave(true));
      }
    }
    drawWave(false);

    audio.addEventListener('loadedmetadata', () => {
      if (isFinite(audio.duration)) {
        scrub.max = String(audio.duration);
        scrub.disabled = false;
        timecode.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
      }
    });

    audio.addEventListener('timeupdate', () => {
      scrub.value = String(audio.currentTime);
      const dur = isFinite(audio.duration) ? audio.duration : 14;
      timecode.textContent = `${fmt(audio.currentTime)} / ${fmt(dur)}`;
    });

    scrub.addEventListener('input', () => {
      audio.currentTime = Number(scrub.value);
    });

    toggleBtn.addEventListener('click', async () => {
      if (audio.paused) {
        ensureAnalyser();
        if (audioCtx && audioCtx.state === 'suspended') {
          await audioCtx.resume();
        }
        await audio.play();
        toggleBtn.setAttribute('aria-pressed', 'true');
        labelEl.textContent = 'Playing — Vinh Phú Hall chorus';
        scrub.disabled = false;
        drawWave(true);
      } else {
        audio.pause();
        toggleBtn.setAttribute('aria-pressed', 'false');
        labelEl.textContent = 'Paused — resume Vinh Phú Hall chorus';
        if (rafId) cancelAnimationFrame(rafId);
        drawWave(false);
      }
    });

    audio.addEventListener('ended', () => {
      toggleBtn.setAttribute('aria-pressed', 'false');
      labelEl.textContent = 'Listen again — Vinh Phú Hall chorus';
      if (rafId) cancelAnimationFrame(rafId);
      drawWave(false);
    });
  }

  // Lightbox
  const dialog = document.querySelector('.cinema-lightbox');
  const lbImg = dialog ? dialog.querySelector('img') : null;
  const lbCap = dialog ? dialog.querySelector('[data-lb-caption]') : null;
  const lbClose = dialog ? dialog.querySelector('[data-lb-close]') : null;

  document.querySelectorAll('[data-lightbox-img]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (!dialog || !lbImg || !lbCap) return;
      e.preventDefault();
      lbImg.src = link.getAttribute('href');
      const innerImg = link.querySelector('img');
      lbImg.alt = innerImg ? innerImg.alt : '';
      lbCap.textContent = link.dataset.caption || '';
      dialog.showModal();
    });
  });

  if (lbClose && dialog) {
    lbClose.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
})();
