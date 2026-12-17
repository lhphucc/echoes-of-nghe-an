(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bar = document.querySelector('[data-score-progress]');

  function updateScroll() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max))})`;
  }
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  if (!prefersReduced && window.Lenis && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    const lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on('scroll', window.ScrollTrigger.update);
    window.gsap.ticker.add((t) => lenis.raf(t * 1000));
    window.gsap.ticker.lagSmoothing(0);

    document.querySelectorAll('[data-score-reveal]').forEach((el) => {
      window.gsap.from(el, {
        y: 22,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });
  }

  // Hero Lam River Resonance Ribbon + Opening Chorus Audio
  const heroCanvas = document.getElementById('hero-resonance');
  const hCtx = heroCanvas ? heroCanvas.getContext('2d') : null;
  let audioEnergy = 0;
  let heroPlaying = false;
  let heroCtx = null;
  let heroAnalyser = null;
  let heroData = null;

  function resizeHeroCanvas() {
    if (!heroCanvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const rect = heroCanvas.parentElement.getBoundingClientRect();
    heroCanvas.width = Math.max(320, Math.floor(rect.width * dpr));
    heroCanvas.height = Math.max(320, Math.floor(rect.height * dpr));
  }
  resizeHeroCanvas();
  window.addEventListener('resize', resizeHeroCanvas);

  function renderResonance(now) {
    if (!hCtx || !heroCanvas) return;
    const w = heroCanvas.width;
    const h = heroCanvas.height;
    hCtx.clearRect(0, 0, w, h);

    if (heroPlaying && heroAnalyser && heroData) {
      heroAnalyser.getByteFrequencyData(heroData);
      const sum = heroData.reduce((a, b) => a + b, 0);
      audioEnergy = (sum / (heroData.length * 255)) * 1.8;
    } else {
      audioEnergy *= 0.92;
    }

    const t = now * 0.0012;
    const baseline = h * 0.49;
    const amp = 10 + audioEnergy * 34;

    // Three harmonic oral-score staff lines drifting horizontally
    const strokes = [
      { alpha: 0.24, color: '#9d271e', width: 2.2, phase: 0, freq: 0.006 },
      { alpha: 0.14, color: '#191715', width: 1.3, phase: 1.4, freq: 0.0085 },
      { alpha: 0.09, color: '#9d271e', width: 1.0, phase: 2.7, freq: 0.0045 }
    ];

    strokes.forEach((s) => {
      hCtx.beginPath();
      hCtx.strokeStyle = s.color;
      hCtx.globalAlpha = s.alpha;
      hCtx.lineWidth = s.width;
      for (let x = 0; x <= w; x += 14) {
        const y =
          baseline +
          Math.sin(x * s.freq + t + s.phase) * amp +
          Math.cos(x * s.freq * 0.48 - t * 0.7) * (amp * 0.42);
        if (x === 0) hCtx.moveTo(x, y);
        else hCtx.lineTo(x, y);
      }
      hCtx.stroke();
    });
    hCtx.globalAlpha = 1;

    if (!prefersReduced) {
      requestAnimationFrame(renderResonance);
    }
  }
  if (!prefersReduced) {
    requestAnimationFrame(renderResonance);
  } else {
    renderResonance(0);
  }

  // Hero Audio Toggle
  const heroAudioWrap = document.querySelector('[data-hero-audio]');
  if (heroAudioWrap) {
    const audio = heroAudioWrap.querySelector('audio');
    const btn = heroAudioWrap.querySelector('[data-play-hero]');
    const label = heroAudioWrap.querySelector('[data-hero-label]');
    const clock = heroAudioWrap.querySelector('[data-hero-clock]');

    function fmt(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      return `0:${String(s).padStart(2, '0')}`;
    }

    function attachAudioAnalyser() {
      if (heroAnalyser || !window.AudioContext) return;
      try {
        heroCtx = new window.AudioContext();
        const source = heroCtx.createMediaElementSource(audio);
        heroAnalyser = heroCtx.createAnalyser();
        heroAnalyser.fftSize = 64;
        heroData = new Uint8Array(heroAnalyser.frequencyBinCount);
        source.connect(heroAnalyser);
        heroAnalyser.connect(heroCtx.destination);
      } catch (_) {
        heroAnalyser = null;
      }
    }

    audio.addEventListener('timeupdate', () => {
      const dur = isFinite(audio.duration) ? audio.duration : 14;
      clock.textContent = `${fmt(audio.currentTime)} / ${fmt(dur)} · click any artifact to enlarge`;
    });

    btn.addEventListener('click', async () => {
      if (audio.paused) {
        attachAudioAnalyser();
        if (heroCtx && heroCtx.state === 'suspended') await heroCtx.resume();
        await audio.play();
        heroPlaying = true;
        btn.setAttribute('aria-pressed', 'true');
        label.textContent = 'Playing - Vinh Phú Club Opening (Pause)';
      } else {
        audio.pause();
        heroPlaying = false;
        btn.setAttribute('aria-pressed', 'false');
        label.textContent = 'Sound On · Listen to Vinh Phú Club Opening (0:14)';
      }
    });

    audio.addEventListener('ended', () => {
      heroPlaying = false;
      btn.setAttribute('aria-pressed', 'false');
      label.textContent = 'Listen Again · Vinh Phú Club Opening (0:14)';
    });
  }

  // Interactive Pitch Contour + Syllable Dissector in Scene 2
  const TOK_INFO = {
    nhan: {
      curve: [0.35, 0.72, 0.65, 0.42, 0.56, 0.48],
      label: '<strong>Nhấn nhá (Syllable emphasis):</strong> Spoken Nghệ Tĩnh weight locks “Những lời” gently on breath before gliding upward - if a learner flattens dialect consonants, the line loses its folk gravity.'
    },
    bridge: {
      curve: [0.46, 0.62, 0.86, 0.84, 0.76, 0.62],
      label: '<strong>The inserted “ơ” bridge:</strong> Printed right onto rehearsal sheets in Vinh Phú, this open vowel gives thirty differing voices shared acoustic space to crest and wait for each other.'
    },
    tone: {
      curve: [0.68, 0.34, 0.24, 0.40, 0.52, 0.48],
      label: '<strong>Dấu nặng tonal anchor (“dạy”):</strong> Falling dialect depth drops smoothly to the chest floor - artisans stop singers whenever they bounce past this syllable too fast.'
    },
    luyen: {
      curve: [0.42, 0.78, 0.54, 0.80, 0.46, 0.32],
      label: '<strong>Luyến láy (Vocal ornamentation on “ơ lòng”):</strong> Gentle two-peak undulation closes the phrase without heavy vibrato, taught mouth-to-mouth rather than by Western staff notation.'
    }
  };

  const pitchCanvas = document.getElementById('pitch-contour');
  const pCtx = pitchCanvas ? pitchCanvas.getContext('2d') : null;
  const readout = document.querySelector('[data-tok-readout]');

  function drawContour(points) {
    if (!pCtx || !pitchCanvas) return;
    const w = pitchCanvas.width;
    const h = pitchCanvas.height;
    pCtx.clearRect(0, 0, w, h);

    // Subtle pitch guide lines
    pCtx.strokeStyle = 'rgba(241, 234, 217, 0.1)';
    pCtx.lineWidth = 1;
    [0.25, 0.5, 0.75].forEach((r) => {
      pCtx.beginPath();
      pCtx.moveTo(0, h * r);
      pCtx.lineTo(w, h * r);
      pCtx.stroke();
    });

    // Smooth curve through inflection nodes
    const step = w / (points.length - 1);
    pCtx.beginPath();
    pCtx.strokeStyle = '#e37b6f';
    pCtx.lineWidth = 3;
    points.forEach((pt, idx) => {
      const x = idx * step;
      const y = h - pt * (h - 32) - 16;
      if (idx === 0) {
        pCtx.moveTo(x, y);
      } else {
        const prevX = (idx - 1) * step;
        const prevY = h - points[idx - 1] * (h - 32) - 16;
        const midX = (prevX + x) / 2;
        pCtx.bezierCurveTo(midX, prevY, midX, y, x, y);
      }
    });
    pCtx.stroke();

    // Accent nodes
    points.forEach((pt, idx) => {
      const x = idx * step;
      const y = h - pt * (h - 32) - 16;
      pCtx.fillStyle = '#f1ead9';
      pCtx.beginPath();
      pCtx.arc(x, y, 4.5, 0, Math.PI * 2);
      pCtx.fill();
    });
  }

  drawContour(TOK_INFO.nhan.curve);

  document.querySelectorAll('.tok').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tok').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const entry = TOK_INFO[btn.dataset.tok];
      if (entry) {
        drawContour(entry.curve);
        if (readout) readout.innerHTML = entry.label;
      }
    });
  });

  // Lead voice audio button
  const leadAudio = document.getElementById('lab-lead-audio');
  const leadBtn = document.querySelector('[data-play-lead]');
  if (leadAudio && leadBtn) {
    leadBtn.addEventListener('click', async () => {
      if (leadAudio.paused) {
        await leadAudio.play();
        leadBtn.setAttribute('aria-pressed', 'true');
        leadBtn.textContent = '❚❚ Playing Trần Văn Hồng Solo Phrase';
      } else {
        leadAudio.pause();
        leadBtn.setAttribute('aria-pressed', 'false');
        leadBtn.textContent = '▶ Hear Trần Văn Hồng’s Solo Phrase (0:18)';
      }
    });
    leadAudio.addEventListener('ended', () => {
      leadBtn.setAttribute('aria-pressed', 'false');
      leadBtn.textContent = '▶ Hear Trần Văn Hồng’s Solo Phrase (0:18)';
    });
  }

  // Interactive Mic Practice Check
  const micBtn = document.querySelector('[data-mic-toggle]');
  const micStatus = document.querySelector('[data-mic-status]');
  const micScope = document.getElementById('c-mic-scope');
  const micPlayback = document.querySelector('[data-mic-playback]');
  const micPlayAudio = micPlayback ? micPlayback.querySelector('audio') : null;

  let recStream = null;
  let recorder = null;
  let chunks = [];
  let micCtx = null;
  let micAnalyser = null;
  let micRaf = null;
  let recording = false;

  if (micBtn && micScope) {
    const mCtx = micScope.getContext('2d');

    function drawIdleScope() {
      mCtx.clearRect(0, 0, micScope.width, micScope.height);
      mCtx.strokeStyle = 'rgba(241, 234, 217, 0.2)';
      mCtx.lineWidth = 1;
      mCtx.beginPath();
      mCtx.moveTo(0, micScope.height / 2);
      mCtx.lineTo(micScope.width, micScope.height / 2);
      mCtx.stroke();
    }
    drawIdleScope();

    function drawLiveScope() {
      if (!recording || !micAnalyser) return;
      const arr = new Uint8Array(micAnalyser.fftSize);
      micAnalyser.getByteTimeDomainData(arr);
      mCtx.clearRect(0, 0, micScope.width, micScope.height);
      mCtx.strokeStyle = '#e37b6f';
      mCtx.lineWidth = 2;
      mCtx.beginPath();
      const slice = micScope.width / arr.length;
      arr.forEach((v, i) => {
        const y = ((v - 128) / 128) * (micScope.height * 0.42) + micScope.height / 2;
        if (i === 0) mCtx.moveTo(0, y);
        else mCtx.lineTo(i * slice, y);
      });
      mCtx.stroke();
      micRaf = requestAnimationFrame(drawLiveScope);
    }

    micBtn.addEventListener('click', async () => {
      if (!recording) {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          micStatus.textContent = 'Microphone capture unavailable in this browser context';
          return;
        }
        try {
          recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          chunks = [];
          recorder = new MediaRecorder(recStream);
          micCtx = new window.AudioContext();
          const src = micCtx.createMediaStreamSource(recStream);
          micAnalyser = micCtx.createAnalyser();
          micAnalyser.fftSize = 256;
          src.connect(micAnalyser);

          recorder.ondataavailable = (ev) => { if (ev.data.size > 0) chunks.push(ev.data); };
          recorder.onstop = () => {
            const blob = new Blob(chunks, { type: 'audio/webm' });
            if (micPlayAudio && micPlayback) {
              micPlayAudio.src = URL.createObjectURL(blob);
              micPlayback.hidden = false;
            }
            if (recStream) recStream.getTracks().forEach((t) => t.stop());
            if (micRaf) cancelAnimationFrame(micRaf);
            drawIdleScope();
            micStatus.textContent = 'Local vocal take captured - listen back below';
          };

          recorder.start();
          recording = true;
          micBtn.setAttribute('aria-pressed', 'true');
          micBtn.textContent = '■ Stop Vocal Take';
          micStatus.textContent = 'Recording locally (keep the “ơ” sustain steady)...';
          drawLiveScope();
        } catch (_) {
          micStatus.textContent = 'Microphone permission denied or blocked';
        }
      } else {
        recording = false;
        micBtn.setAttribute('aria-pressed', 'false');
        micBtn.textContent = '● Test Vocal Take (Mic)';
        if (recorder && recorder.state !== 'inactive') recorder.stop();
      }
    });
  }

  // Modal lightboxes
  const modal = document.querySelector('.artifact-modal');
  const mImg = modal ? modal.querySelector('img') : null;
  const mCap = modal ? modal.querySelector('[data-modal-text]') : null;
  const mClose = modal ? modal.querySelector('[data-close-modal]') : null;

  document.querySelectorAll('[data-artifact-zoom]').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (!modal || !mImg || !mCap) return;
      e.preventDefault();
      mImg.src = a.getAttribute('href');
      const inner = a.querySelector('img');
      mImg.alt = inner ? inner.alt : '';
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
