(() => {
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false;

  const localizedMessages = new Map();
  function setLocalText(el, en, vi) {
    if (!el) return;
    localizedMessages.set(el, { en, vi });
    el.textContent = window.getEchoesLang?.() === 'vi' ? vi : en;
  }
  document.addEventListener('echoes:lang', () => {
    for (const [el, text] of localizedMessages) el.textContent = text[window.getEchoesLang?.() === 'vi' ? 'vi' : 'en'];
  });

  const clock = seconds => {
    const s = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  /* -------------------- Exclusive Media Playback (incl. Lyrics Iframe) -------------------- */
  function pauseMedia(except) {
    for (const el of document.querySelectorAll('audio, video')) {
      if (el !== except && !el.paused) el.pause();
    }
    const frame = document.getElementById('song-iframe');
    const iframeAudio = frame?.contentDocument?.getElementById('audio');
    if (iframeAudio && iframeAudio !== except && !iframeAudio.paused) iframeAudio.pause();
  }
  document.addEventListener('play', e => {
    if (e.target instanceof HTMLMediaElement) pauseMedia(e.target);
  }, true);

  function setupSongIframe() {
    const frame = document.getElementById('song-iframe');
    if (!frame) return;

    function sync() {
      try {
        const doc = frame.contentDocument;
        if (!doc) return;
        const card = doc.getElementById('panel');
        if (card) {
          const updateH = () => {
            const h = Math.ceil(card.getBoundingClientRect().height) + 8;
            if (h > 420) frame.style.height = `${h}px`;
          };
          updateH();
          if (window.ResizeObserver) {
            new ResizeObserver(updateH).observe(card);
          }
        }
        const iAudio = doc.getElementById('audio');
        if (iAudio && !iAudio.dataset.wired) {
          iAudio.dataset.wired = '1';
          iAudio.addEventListener('play', () => pauseMedia(iAudio));
        }
      } catch (_) {}
    }

    frame.addEventListener('load', sync);
    sync();
  }
  setupSongIframe();

  /* -------------------- Reading Progress & Sunlit Header Elevation -------------------- */
  const progressBar = document.querySelector('.reading-progress');
  const header = document.querySelector('[data-header]');

  function updateChromeState() {
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / maxScroll))})`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 24);
    }
  }
  window.addEventListener('scroll', updateChromeState, { passive: true });
  window.addEventListener('resize', updateChromeState, { passive: true });
  updateChromeState();

  /* -------------------- Chapter Nav Active Location -------------------- */
  function setupChapterLinks() {
    const links = [...document.querySelectorAll('.desktop-nav a')];
    if (!links.length) return;
    const menu = document.querySelector('.chapter-menu');
    if (menu) {
      links.forEach(link => link.addEventListener('click', () => {
        menu.open = false;
        menu.querySelector('summary').focus({ preventScroll: true });
      }));
      document.addEventListener('click', event => {
        if (!menu.contains(event.target)) menu.open = false;
      });
      menu.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || !menu.open) return;
        menu.open = false;
        menu.querySelector('summary').focus();
      });
    }
    const sections = links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach(l => l.removeAttribute('aria-current'));
        const active = links.find(l => l.getAttribute('href') === `#${entry.target.id}`);
        if (active) active.setAttribute('aria-current', 'location');
      }
    }, { rootMargin: '-32% 0px -56% 0px' });
    sections.forEach(sec => observer.observe(sec));
  }
  setupChapterLinks();

  /* -------------------- Continuous Organic Float + Pointer Multi-Plane Depth -------------------- */
  function initHeroFloatAndDepth() {
    const cards = [...document.querySelectorAll('.hero-card[data-depth]')];
    if (!cards.length) return;

    let nx = 0;
    let ny = 0;

    if (finePointer && !prefersReduced) {
      window.addEventListener('pointermove', e => {
        document.documentElement.style.setProperty('--pointer-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--pointer-y', `${e.clientY}px`);
        nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      }, { passive: true });
    }

    if (prefersReduced) return;

    let start = performance.now();
    function tick(now) {
      const t = (now - start) * 0.0011;
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const d = parseFloat(card.dataset.depth || '0.6');
        const floatY = Math.sin(t + i * 1.45) * 7.5;
        const floatX = Math.cos(t * 0.72 + i * 0.9) * 4.5;
        const tx = (-nx * 14 * d + floatX).toFixed(2);
        const ty = (-ny * 10 * d + floatY).toFixed(2);
        card.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }
      if (!document.hidden) requestAnimationFrame(tick);
      else setTimeout(() => requestAnimationFrame(tick), 300);
    }
    requestAnimationFrame(tick);
  }
  initHeroFloatAndDepth();

  /* -------------------- Bright Lam River Silk Ribbons & Sunlit Motes -------------------- */
  let audioEnergyBoost = 0;
  function initLamCanvas() {
    const canvas = document.getElementById('lam-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const particles = Array.from({ length: 44 }, (_, i) => ({
      x: (i * 0.097 + Math.random()) % 1,
      y: 0.1 + Math.random() * 0.78,
      r: 1.4 + Math.random() * 2.4,
      speed: 0.000045 + Math.random() * 0.00008,
      alpha: 0.25 + Math.random() * 0.35,
      tint: i % 2 === 0 ? '217, 130, 24' : '21, 122, 120'
    }));

    function resize() {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(300, Math.floor(rect.width));
      h = Math.max(300, Math.floor(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let phase = 0;
    function draw() {
      ctx.clearRect(0, 0, w, h);
      const boost = 1 + audioEnergyBoost * 1.9;

      const lines = [
        { yBase: 0.74, amp: 24 * boost, freq: 0.0036, speed: 0.012, color: 'rgba(217, 130, 24, 0.26)', width: 1.8 },
        { yBase: 0.78, amp: 18 * boost, freq: 0.0049, speed: -0.015, color: 'rgba(184, 35, 40, 0.19)', width: 1.5 },
        { yBase: 0.82, amp: 28 * boost, freq: 0.0028, speed: 0.009, color: 'rgba(21, 122, 120, 0.22)', width: 1.4 }
      ];
      for (const l of lines) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 16) {
          const y = h * l.yBase + Math.sin(x * l.freq + phase * (l.speed * 60)) * l.amp
            + Math.cos(x * l.freq * 0.52 - phase * 0.4) * (l.amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = l.color;
        ctx.lineWidth = l.width;
        ctx.stroke();
      }

      for (const p of particles) {
        const px = p.x * w;
        const py = p.y * h + Math.sin(phase * 0.9 + p.x * 12) * 9;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.tint}, ${p.alpha})`;
        ctx.fill();
        if (!prefersReduced) {
          p.x = (p.x + p.speed * boost) % 1;
        }
      }

      if (!prefersReduced && !document.hidden) {
        phase += 0.016;
        requestAnimationFrame(draw);
      }
    }
    draw();
  }
  initLamCanvas();

  /* -------------------- Hero & Studio Audio Players + Bright Spectrum -------------------- */
  function setupHeroPlayer() {
    const panel = document.querySelector('[data-player]');
    if (!panel) return;
    const audio = panel.querySelector('audio');
    const button = panel.querySelector('.play-btn');
    const scrubber = panel.querySelector('.scrubber');
    const duration = panel.querySelector('.duration');
    const status = panel.querySelector('.player-status');
    const specCanvas = panel.querySelector('.wave-spectrum');
    const sCtx = specCanvas?.getContext('2d');

    const bars = 46;
    const baseHeights = Array.from({ length: bars }, (_, i) =>
      0.24 + 0.52 * Math.abs(Math.sin(i * 0.37 + 0.6)) * (0.65 + 0.35 * Math.cos(i * 0.19))
    );

    function drawSpectrum(playing, progressRatio) {
      if (!sCtx || !specCanvas) return;
      const cw = specCanvas.width;
      const ch = specCanvas.height;
      sCtx.clearRect(0, 0, cw, ch);
      const step = cw / bars;
      const t = performance.now() * 0.004;
      for (let i = 0; i < bars; i++) {
        const mod = playing ? (0.55 + 0.45 * Math.sin(t * 2.2 + i * 0.65)) : 1;
        const val = Math.min(1, baseHeights[i] * mod);
        const bh = Math.max(4, val * (ch - 8));
        const x = i * step + 2;
        const y = (ch - bh) * 0.5;
        const played = (i / bars) <= progressRatio;
        sCtx.fillStyle = played ? '#b82328' : 'rgba(217, 130, 24, 0.34)';
        sCtx.fillRect(x, y, Math.max(3, step - 4), bh);
      }
    }

    let rafId = 0;
    function tick() {
      const playing = !audio.paused && !audio.ended;
      const total = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 20;
      const ratio = Math.min(1, audio.currentTime / total);
      audioEnergyBoost = playing ? 0.9 : Math.max(0, audioEnergyBoost * 0.9);
      drawSpectrum(playing, ratio);
      if (playing) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    function syncTime() {
      const total = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 20;
      scrubber.disabled = false;
      scrubber.max = String(total);
      scrubber.value = String(audio.currentTime);
      duration.textContent = `${clock(audio.currentTime)} / ${clock(total)}`;
      drawSpectrum(!audio.paused && !audio.ended, audio.currentTime / total);
    }

    function syncPlayState() {
      const playing = !audio.paused && !audio.ended;
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', window.getEchoesLang?.() === 'vi' ? (playing ? 'Tạm dừng bản thu Ví Giặm mở đầu' : 'Phát bản thu Ví Giặm mở đầu') : (playing ? 'Pause opening Ví Giặm recording' : 'Play opening Ví Giặm recording'));
      if (playing && !rafId) rafId = requestAnimationFrame(tick);
      if (!playing) drawSpectrum(false, audio.currentTime / (audio.duration || 20));
    }

    button.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().catch(() => {
          status.hidden = false;
          setLocalText(status, 'Browser prevented audio start - click play again or check audio output.', 'Trình duyệt chưa cho phát âm thanh - hãy bấm phát lại hoặc kiểm tra đầu ra âm thanh.');
        });
      } else {
        audio.pause();
      }
    });
    scrubber.addEventListener('input', () => {
      if (audio.readyState > 0) audio.currentTime = Number(scrubber.value);
      syncTime();
    });
    audio.addEventListener('loadedmetadata', syncTime);
    audio.addEventListener('timeupdate', syncTime);
    audio.addEventListener('play', syncPlayState);
    audio.addEventListener('pause', syncPlayState);
    audio.addEventListener('ended', syncPlayState);
    document.addEventListener('echoes:lang', syncPlayState);
    drawSpectrum(false, 0);

    // Browsers may block audible autoplay. The same play button remains available.
    if (!document.hidden && window.scrollY < 80 && (!location.hash || location.hash === '#top')) {
      audio.play().catch(() => {});
    }
  }
  setupHeroPlayer();

  /* -------------------- Studio Chorus Visualizer (Daylight Colors) -------------------- */
  function setupChorusVisualizer() {
    const canvas = document.getElementById('chorus-visualizer');
    const track = document.querySelector('[data-studio-audio="chorus"] audio');
    if (!canvas || !track) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cols = 38;
    function render(active) {
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);
      const t = performance.now() * 0.005;
      const barW = (cw - 24) / cols;
      for (let i = 0; i < cols; i++) {
        const amp = active
          ? (0.25 + 0.72 * Math.abs(Math.sin(t + i * 0.42) * Math.cos(t * 0.6 - i * 0.2)))
          : (0.14 + 0.14 * Math.abs(Math.sin(i * 0.5)));
        const h = Math.max(5, amp * (ch - 14));
        const x = 12 + i * barW;
        const y = ch - h - 6;
        ctx.fillStyle = active ? '#b82328' : 'rgba(21, 122, 120, 0.34)';
        ctx.fillRect(x, y, Math.max(4, barW - 4), h);
      }
      if (!track.paused && !track.ended) requestAnimationFrame(() => render(true));
    }

    track.addEventListener('play', () => render(true));
    track.addEventListener('pause', () => render(false));
    track.addEventListener('ended', () => render(false));
    render(false);
  }
  setupChorusVisualizer();

  /* -------------------- Classroom 3-Step Tabs + Interactive Inflection Contour Lab -------------------- */
  function setupLessonConsole() {
    const tabs = [...document.querySelectorAll('[data-step-target]')];
    const panels = [...document.querySelectorAll('[data-step-panel]')];
    if (!tabs.length || !panels.length) return;

    function activate(stepId) {
      pauseMedia();
      tabs.forEach(t => {
        const match = t.dataset.stepTarget === stepId;
        t.classList.toggle('is-active', match);
        t.setAttribute('aria-selected', String(match));
      });
      panels.forEach(p => {
        const match = p.dataset.stepPanel === stepId;
        p.classList.toggle('is-active', match);
        p.hidden = !match;
      });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', () => activate(tab.dataset.stepTarget));
    });
  }
  setupLessonConsole();

  function setupInflectionLab() {
    const specs = {
      en: {
        nhan: {
          curve: [0.35, 0.72, 0.65, 0.42, 0.56, 0.48],
          text: '<strong>Syllable emphasis (“Những lời”):</strong> Spoken Nghệ Tĩnh inflection anchors the opening words gently on breath before gliding upward - if the dialect consonant softens, the phrase loses its folk character.'
        },
        bridge: {
          curve: [0.46, 0.62, 0.86, 0.84, 0.76, 0.62],
          text: '<strong>Sustained “ơ” vowel bridge:</strong> Inserted between lexical words on printed sheets, this sustained vowel gives the singer breathing space to bend pitch smoothly instead of clipping across phrases.'
        },
        tone: {
          curve: [0.68, 0.34, 0.24, 0.4, 0.52, 0.48],
          text: '<strong>Deep dipped tone (“dạy”):</strong> Rather than smoothing syllables into standard pop phrasing, artisans preserve regional low-dipped dialect tones cleanly inside the melody.'
        },
        luyen: {
          curve: [0.42, 0.78, 0.54, 0.8, 0.46, 0.32],
          text: '<strong>Closing vocal turn (“ơ lòng”):</strong> At the end of a verse line, the voice turns downward and holds steady resonance - the exact sustain Trần Văn Hồng instructs the chorus never to rush.'
        }
      },
      vi: {
        nhan: {
          curve: [0.35, 0.72, 0.65, 0.42, 0.56, 0.48],
          text: '<strong>Nhấn nhá (“Những lời”):</strong> Độ nhấn đặc trưng Xứ Nghệ neo chắc những tiếng đầu trên cột hơi trước khi luyến cao - nếu hát lướt nhạt đi, câu ví sẽ mất ngay chất dân gian bản địa.'
        },
        bridge: {
          curve: [0.46, 0.62, 0.86, 0.84, 0.76, 0.62],
          text: '<strong>Đệm tiếng “ơ” (Cầu nối hơi):</strong> Được in thẳng vào bản lời ở Vinh Phú, nguyên âm mở này tạo quãng nghỉ hơi chung giúp cả phòng ngân nối cao độ mượt mà thay vì ngắt vội.'
        },
        tone: {
          curve: [0.68, 0.34, 0.24, 0.4, 0.52, 0.48],
          text: '<strong>Thanh nặng &amp; dấu hỏi (“dạy”):</strong> Thay vì làm tròn âm theo lối hát nhạc nhẹ, nghệ nhân giữ trọn độ trầm của thanh nặng vùng Nghệ Tĩnh ngay trong đường nét giai điệu.'
        },
        luyen: {
          curve: [0.42, 0.78, 0.54, 0.8, 0.46, 0.32],
          text: '<strong>Luyến láy cuối câu (“ơ lòng”):</strong> Vào cuối khổ hát, giọng thả xuống nhẹ rồi giữ độ ngân đều - chính điểm ngân mà Nghệ nhân Trần Văn Hồng luôn nhắc cả lớp không được vội quay nhịp.'
        }
      }
    };

    const pills = [...document.querySelectorAll('[data-inflection-lab] .syllable-pill')];
    const output = document.querySelector('[data-inflection-output]');
    const contour = document.getElementById('pitch-contour');
    const cCtx = contour?.getContext('2d');
    let activeKey = 'nhan';

    function drawCurve(pts) {
      if (!cCtx || !contour) return;
      const cw = contour.width;
      const ch = contour.height;
      cCtx.clearRect(0, 0, cw, ch);

      cCtx.strokeStyle = 'rgba(23, 27, 36, 0.08)';
      cCtx.lineWidth = 1;
      [0.25, 0.5, 0.75].forEach(r => {
        cCtx.beginPath();
        cCtx.moveTo(0, ch * r);
        cCtx.lineTo(cw, ch * r);
        cCtx.stroke();
      });

      const step = cw / (pts.length - 1);
      cCtx.beginPath();
      cCtx.strokeStyle = '#b82328';
      cCtx.lineWidth = 2.6;
      pts.forEach((p, idx) => {
        const x = idx * step;
        const y = ch - p * (ch - 22) - 11;
        if (idx === 0) cCtx.moveTo(x, y);
        else {
          const prevX = (idx - 1) * step;
          const prevY = ch - pts[idx - 1] * (ch - 22) - 11;
          cCtx.bezierCurveTo((prevX + x) / 2, prevY, (prevX + x) / 2, y, x, y);
        }
      });
      cCtx.stroke();

      pts.forEach((p, idx) => {
        const x = idx * step;
        const y = ch - p * (ch - 22) - 11;
        cCtx.fillStyle = '#d98218';
        cCtx.beginPath();
        cCtx.arc(x, y, 4, 0, Math.PI * 2);
        cCtx.fill();
      });
    }

    function refreshLab() {
      const lang = (window.getEchoesLang ? window.getEchoesLang() : 'en');
      const dict = specs[lang] || specs.en;
      const entry = dict[activeKey] || dict.nhan;
      if (output) output.innerHTML = entry.text;
      drawCurve(entry.curve);
    }

    refreshLab();
    document.addEventListener('echoes:lang', refreshLab);
    if (!pills.length || !output) return;

    pills.forEach(btn => {
      btn.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        activeKey = btn.dataset.note || 'nhan';
        refreshLab();
      });
    });
  }
  setupInflectionLab();

  /* -------------------- Browser Microphone Practice Recorder -------------------- */
  function setupRecorder() {
    const box = document.querySelector('[data-recorder]');
    if (!box) return;
    const btn = box.querySelector('.record-button');
    const btnLabel = btn?.querySelector('span');
    const timer = box.querySelector('.record-timer');
    const status = box.querySelector('.record-status');
    const takeBox = box.querySelector('.take');
    const takeAudio = takeBox?.querySelector('audio');
    const saveBtn = takeBox?.querySelector('[data-download]');
    const discardBtn = takeBox?.querySelector('[data-discard]');
    const scopeCanvas = document.getElementById('mic-oscilloscope');
    const sCtx = scopeCanvas?.getContext('2d');

    if (!btn || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      if (status) setLocalText(status, 'Browser microphone recording is unavailable here. You can still listen and sing along using the tracks beside this panel.', 'Trình duyệt hiện không hỗ trợ ghi âm micro. Bạn vẫn có thể nghe và hát theo các bản thu bên cạnh.');
      return;
    }

    btn.hidden = false;
    let recorder = null;
    let stream = null;
    let chunks = [];
    let startTime = 0;
    let timerId = 0;
    let takeUrl = '';
    let audioCtx = null;
    let analyser = null;
    let scopeRaf = 0;

    function drawIdleScope() {
      if (!sCtx || !scopeCanvas) return;
      const cw = scopeCanvas.width;
      const ch = scopeCanvas.height;
      sCtx.clearRect(0, 0, cw, ch);
      sCtx.strokeStyle = 'rgba(21, 122, 120, 0.35)';
      sCtx.lineWidth = 1.5;
      sCtx.beginPath();
      sCtx.moveTo(10, ch / 2);
      sCtx.lineTo(cw - 10, ch / 2);
      sCtx.stroke();
    }

    function drawLiveScope() {
      if (!sCtx || !scopeCanvas || !analyser || !recorder || recorder.state !== 'recording') {
        drawIdleScope();
        return;
      }
      const data = new Uint8Array(analyser.fftSize);
      analyser.getByteTimeDomainData(data);
      const cw = scopeCanvas.width;
      const ch = scopeCanvas.height;
      sCtx.clearRect(0, 0, cw, ch);
      sCtx.strokeStyle = '#b82328';
      sCtx.lineWidth = 2.2;
      sCtx.beginPath();
      const slice = cw / data.length;
      for (let i = 0; i < data.length; i++) {
        const v = (data[i] - 128) / 128;
        const y = ch / 2 + v * (ch * 0.42);
        if (i === 0) sCtx.moveTo(0, y);
        else sCtx.lineTo(i * slice, y);
      }
      sCtx.stroke();
      scopeRaf = requestAnimationFrame(drawLiveScope);
    }

    function stopRecording() {
      clearInterval(timerId);
      cancelAnimationFrame(scopeRaf);
      if (recorder && recorder.state === 'recording') recorder.stop();
      if (stream) stream.getTracks().forEach(t => t.stop());
      if (audioCtx) {
        audioCtx.close().catch(() => {});
        audioCtx = null;
      }
      btn.setAttribute('aria-pressed', 'false');
      if (btnLabel) setLocalText(btnLabel, 'Record again', 'Ghi lại');
      drawIdleScope();
    }

    btn.addEventListener('click', async () => {
      if (recorder && recorder.state === 'recording') {
        stopRecording();
        return;
      }
      localizedMessages.delete(status);
      status.textContent = '';
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.addEventListener('dataavailable', e => {
          if (e.data.size > 0) chunks.push(e.data);
        });
        recorder.addEventListener('stop', () => {
          if (takeUrl) URL.revokeObjectURL(takeUrl);
          const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
          takeUrl = URL.createObjectURL(blob);
          takeAudio.src = takeUrl;
          takeBox.hidden = false;
          setLocalText(status, 'Recorded locally in this tab. Play back or save below.', 'Đã lưu cục bộ trên tab này. Nghe lại hoặc tải về bên dưới.');
        });

        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) {
            audioCtx = new AC();
            const src = audioCtx.createMediaStreamSource(stream);
            analyser = audioCtx.createAnalyser();
            analyser.fftSize = 256;
            src.connect(analyser);
          }
        } catch { analyser = null; }

        recorder.start();
        startTime = Date.now();
        timer.hidden = false;
        timer.textContent = '0:00 / 0:30';
        btn.setAttribute('aria-pressed', 'true');
        if (btnLabel) setLocalText(btnLabel, 'Stop recording', 'Dừng ghi âm');
        setLocalText(status, 'Recording live microphone input…', 'Đang thu âm từ micro…');
        if (analyser) drawLiveScope();

        timerId = setInterval(() => {
          const elapsed = Math.floor((Date.now() - startTime) / 1000);
          timer.textContent = `${clock(elapsed)} / 0:30`;
          if (elapsed >= 30) stopRecording();
        }, 250);
      } catch {
        setLocalText(status, 'Microphone access was denied or unavailable. Sample playback above still works normally.', 'Micro bị từ chối quyền hoặc không khả dụng. Các bản nghe mẫu bên cạnh vẫn phát bình thường.');
      }
    });

    saveBtn?.addEventListener('click', () => {
      if (!takeUrl) return;
      const a = document.createElement('a');
      a.href = takeUrl;
      a.download = `vi-giam-take-${Date.now()}.webm`;
      a.click();
    });

    discardBtn?.addEventListener('click', () => {
      if (takeUrl) URL.revokeObjectURL(takeUrl);
      takeUrl = '';
      takeAudio.removeAttribute('src');
      takeBox.hidden = true;
      timer.hidden = true;
      setLocalText(status, 'Take discarded.', 'Đã xóa bản thu.');
    });

    drawIdleScope();
  }
  setupRecorder();

  /* -------------------- Persistent Reader Poll with Breakdown -------------------- */
  function setupPoll() {
    const form = document.querySelector('[data-poll]');
    const resultsBox = document.querySelector('[data-poll-results]');
    const status = form?.querySelector('.poll-status');
    if (!form || !resultsBox) return;

    form.hidden = false;
    const STORE_KEY = 'echoes_nghe_an_poll_v2';
    const baseTallies = { schools: 48, community: 31, online: 21 };

    function render(selectedChoice, isUpdate) {
      const counts = { ...baseTallies };
      if (selectedChoice && Object.hasOwn(counts, selectedChoice)) counts[selectedChoice] += 1;
      const total = counts.schools + counts.community + counts.online;

      for (const row of resultsBox.querySelectorAll('.result-row')) {
        const key = row.dataset.result;
        const pct = Math.round((counts[key] / total) * 100);
        row.querySelector('[data-pct]').textContent = `${pct}%`;
        row.querySelector('.result-bar').style.width = `${pct}%`;
      }
      resultsBox.hidden = false;
      if (isUpdate && status) {
        setLocalText(status, 'Vote saved locally in this browser.', 'Đã lưu lựa chọn trên trình duyệt.');
      }
    }

    const saved = localStorage.getItem(STORE_KEY);
    if (saved) {
      const input = form.querySelector(`input[value="${saved}"]`);
      if (input) input.checked = true;
      render(saved, false);
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      const checked = form.querySelector('input[name="choice"]:checked');
      if (!checked) return;
      localStorage.setItem(STORE_KEY, checked.value);
      render(checked.value, true);
    });
  }
  setupPoll();

  /* -------------------- Accessible Fullscreen Photo Lightbox -------------------- */
  function setupLightbox() {
    const dialog = document.querySelector('dialog.lightbox');
    if (!dialog) return;
    const triggers = [...document.querySelectorAll('[data-gallery-trigger]')];
    if (!triggers.length) return;

    const img = dialog.querySelector('img');
    const caption = dialog.querySelector('[data-lightbox-caption]');
    const count = dialog.querySelector('[data-lightbox-count]');
    let index = 0;
    let lastTrigger = null;

    function show(i) {
      index = (i + triggers.length) % triggers.length;
      const t = triggers[index];
      const thumbImg = t.querySelector('img');
      img.src = t.getAttribute('href');
      img.alt = thumbImg?.alt || '';
      caption.textContent = t.dataset.caption || thumbImg?.alt || '';
      count.textContent = `${index + 1} / ${triggers.length}`;
    }

    document.addEventListener('echoes:lang', () => { if (dialog.open) show(index); });

    triggers.forEach((t, i) => {
      t.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        lastTrigger = t;
        show(i);
        dialog.showModal();
        dialog.querySelector('[data-close-photo]')?.focus();
      });
    });

    dialog.querySelector('[data-close-photo]')?.addEventListener('click', () => dialog.close());
    dialog.querySelector('[data-prev-photo]')?.addEventListener('click', () => show(index - 1));
    dialog.querySelector('[data-next-photo]')?.addEventListener('click', () => show(index + 1));
    dialog.addEventListener('click', e => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => lastTrigger?.focus());
    dialog.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
  }
  setupLightbox();

  /* -------------------- Lenis + GSAP + ScrollTrigger Motion Engine -------------------- */
  function initMotion() {
    const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
    const hasLenis = typeof window.Lenis !== 'undefined';
    const stripSection = document.getElementById('hall-gallery');
    const stripTrack = document.querySelector('[data-filmstrip]');
    const stripViewport = document.querySelector('.filmstrip-viewport');
    const stripCounter = document.querySelector('[data-strip-counter]');
    const stripPrev = document.querySelector('[data-strip-prev]');
    const stripNext = document.querySelector('[data-strip-next]');
    const plates = [...document.querySelectorAll('.film-plate')];

    let lenis = null;
    if (!prefersReduced && hasLenis) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
      if (hasGSAP) {
        gsap.registerPlugin(ScrollTrigger);
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(time => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = time => { lenis.raf(time); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    } else if (hasGSAP) {
      gsap.registerPlugin(ScrollTrigger);
    }

    document.querySelector('[data-reprise]')?.addEventListener('click', e => {
      e.preventDefault();
      if (lenis) lenis.scrollTo(0, { duration: 1.2 });
      else window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      const player = document.querySelector('[data-player]');
      const audio = player?.querySelector('audio');
      if (audio && audio.readyState > 0) audio.currentTime = 0;
      player?.querySelector('.play-btn')?.focus({ preventScroll: true });
    });

    document.querySelectorAll('a[href^="#"]').forEach(link => {
      if (link.hasAttribute('data-reprise')) return;
      link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        if (lenis) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -102, duration: 1.0 });
        }
      });
    });

    let plateIdx = 0;
    const setCounter = idx => {
      plateIdx = Math.max(0, Math.min(plates.length - 1, idx));
      if (stripCounter) {
        stripCounter.textContent = `${String(plateIdx + 1).padStart(2, '0')} / ${String(plates.length).padStart(2, '0')}`;
      }
    };
    stripPrev?.addEventListener('click', () => {
      setCounter(plateIdx - 1);
      if (stripSection?.classList.contains('is-pinned') && window.ScrollTrigger) {
        const st = ScrollTrigger.getById('hall-filmstrip');
        if (st) {
          const y = st.start + (st.end - st.start) * (plateIdx / Math.max(1, plates.length - 1));
          if (lenis) lenis.scrollTo(y, { duration: 0.7 });
          else window.scrollTo({ top: y, behavior: 'smooth' });
          return;
        }
      }
      if (stripViewport && plates[plateIdx]) {
        stripViewport.scrollTo({ left: plates[plateIdx].offsetLeft - 32, behavior: 'smooth' });
      }
    });
    stripNext?.addEventListener('click', () => {
      setCounter(plateIdx + 1);
      if (stripSection?.classList.contains('is-pinned') && window.ScrollTrigger) {
        const st = ScrollTrigger.getById('hall-filmstrip');
        if (st) {
          const y = st.start + (st.end - st.start) * (plateIdx / Math.max(1, plates.length - 1));
          if (lenis) lenis.scrollTo(y, { duration: 0.7 });
          else window.scrollTo({ top: y, behavior: 'smooth' });
          return;
        }
      }
      if (stripViewport && plates[plateIdx]) {
        stripViewport.scrollTo({ left: plates[plateIdx].offsetLeft - 32, behavior: 'smooth' });
      }
    });

    if (!hasGSAP || prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-copy > *', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
      gsap.from('.hero-card', {
        y: 34,
        scale: 0.96,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'opacity,scale'
      });

      gsap.utils.toArray('section .section-heading').forEach(heading => {
        gsap.from(heading, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: heading, start: 'top 84%', once: true }
        });
      });

      gsap.utils.toArray('.reveal-shutter').forEach((fig, idx) => {
        const image = fig.querySelector('img');
        gsap.from(fig, {
          clipPath: 'inset(0 0 12% 0 round 8px)',
          y: 24,
          opacity: 0,
          duration: 0.85,
          delay: (idx % 4) * 0.06,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: { trigger: fig, start: 'top 86%', once: true }
        });
        if (image) {
          gsap.fromTo(image,
            { yPercent: -4, scale: 1.07 },
            {
              yPercent: 4,
              scale: 1.07,
              ease: 'none',
              scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: 0.9 }
            }
          );
        }
      });

      gsap.utils.toArray('.artisan-dossier, .editorial-quote, .studio-station').forEach(box => {
        gsap.from(box, {
          y: 26,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: box, start: 'top 85%', once: true }
        });
      });
    });

    mm.add('(min-width: 1000px) and (prefers-reduced-motion: no-preference)', () => {
      if (!stripSection || !stripTrack || !stripViewport) return;
      const getDistance = () => Math.max(0, stripTrack.scrollWidth - window.innerWidth + 140);
      stripSection.classList.add('is-pinned');

      gsap.to(stripTrack, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          id: 'hall-filmstrip',
          trigger: stripSection,
          pin: true,
          scrub: 1.0,
          anticipatePin: 1,
          start: 'top 100px',
          end: () => `+=${Math.max(1100, getDistance())}`,
          invalidateOnRefresh: true,
          onUpdate: self => {
            const idx = Math.round(self.progress * (plates.length - 1));
            setCounter(idx);
          }
        }
      });

      return () => {
        stripSection.classList.remove('is-pinned');
      };
    });

    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  }
  initMotion();
})();
