(() => {
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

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

  /* The 20-second accompaniment starts once, when browser policy allows it. */
  function setupOpeningAmbience() {
    const audio = document.getElementById('opening-ambience');
    const stop = document.querySelector('[data-ambience-stop]');
    if (!audio || !stop || (location.hash && location.hash !== '#top')) return;
    const muteKey = 'echoes-opening-muted';
    let muted = false;
    try { muted = sessionStorage.getItem(muteKey) === 'yes'; } catch {}
    let started = false;

    function begin() {
      if (muted || started || document.hidden) return;
      if ([...document.querySelectorAll('audio, video')].some(media => media !== audio && !media.paused)) return;
      audio.play().catch(() => {
        // A direct entry link below can unlock playback on browsers requiring a gesture.
      });
    }

    audio.addEventListener('playing', () => {
      started = true;
      stop.hidden = false;
      document.querySelector('.hero')?.classList.add('ambience-playing');
    });
    const hideStop = () => {
      if (document.activeElement === stop) {
        document.querySelector('.chapter-menu summary')?.focus({ preventScroll: true });
      }
      stop.hidden = true;
      document.querySelector('.hero')?.classList.remove('ambience-playing');
    };
    audio.addEventListener('pause', hideStop);
    audio.addEventListener('ended', hideStop);
    stop.addEventListener('click', () => {
      muted = true;
      try { sessionStorage.setItem(muteKey, 'yes'); } catch {}
      audio.pause();
    });
    document.querySelectorAll('[data-enter-story]').forEach(link => {
      link.addEventListener('click', event => {
        if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) begin();
      });
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && !audio.paused) audio.pause();
    });
    if (window.scrollY < 80) begin();
  }
  setupOpeningAmbience();

  function setupChorusVisualizer() {
    const canvas = document.getElementById('chorus-visualizer');
    const track = document.querySelector('[data-studio-audio="chorus"] audio');
    const ctx = canvas?.getContext('2d');
    if (!ctx || !track) return;

    // RMS of the supplied together.mp3 in 48 consecutive windows, normalized for display.
    const rms = [
      0.72, 0.9, 0.89, 0.89, 0.87, 0.68, 0.98, 0.86, 0.88, 0.91, 0.82, 0.74,
      0.78, 0.79, 0.87, 0.91, 0.8, 0.6, 0.99, 0.76, 0.73, 0.66, 0.79, 0.77,
      0.74, 0.84, 0.7, 0.52, 0.96, 0.87, 0.85, 0.91, 0.78, 0.74, 0.76, 0.82,
      0.93, 0.87, 0.9, 1.0, 0.82, 0.79, 0.65, 0.59, 0.97, 0.82, 0.87, 0.84
    ];
    function render() {
      const { width, height } = canvas;
      const progress = track.duration > 0 ? track.currentTime / track.duration : 0;
      const step = (width - 20) / rms.length;
      ctx.clearRect(0, 0, width, height);
      rms.forEach((level, index) => {
        const barHeight = Math.max(4, level * (height - 18));
        ctx.fillStyle = index / rms.length < progress ? '#a0372d' : '#456e56';
        ctx.fillRect(10 + index * step, (height - barHeight) / 2, step - 2, barHeight);
      });
    }
    for (const event of ['loadedmetadata', 'timeupdate', 'seeked', 'ended']) {
      track.addEventListener(event, render);
    }
    render();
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
        t.tabIndex = match ? 0 : -1;
      });
      panels.forEach(p => {
        const match = p.dataset.stepPanel === stepId;
        p.classList.toggle('is-active', match);
        p.hidden = !match;
      });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }

    tabs.forEach((tab, index) => {
      tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
      tab.addEventListener('click', () => activate(tab.dataset.stepTarget));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        activate(tabs[next].dataset.stepTarget);
        tabs[next].focus();
      });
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
      document.getElementById('opening-ambience')?.pause();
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

  function setupPoll() {
    const form = document.querySelector('[data-poll]');
    if (!form) return;
    const status = form.querySelector('.poll-status');
    const storeKey = 'echoes_nghe_an_poll_v2';
    const options = [...form.querySelectorAll('input[name="choice"]')];
    const showSaved = () => setLocalText(status, 'Your choice is saved on this device.', 'Lựa chọn của bạn đã được lưu trên thiết bị này.');

    form.hidden = false;
    try {
      const saved = options.find(input => input.value === localStorage.getItem(storeKey));
      if (saved) {
        saved.checked = true;
        showSaved();
      }
    } catch {}

    form.addEventListener('submit', event => {
      event.preventDefault();
      const checked = options.find(input => input.checked);
      if (!checked) return;
      try {
        localStorage.setItem(storeKey, checked.value);
        showSaved();
      } catch {
        setLocalText(status, 'Storage is unavailable in this browser.', 'Trình duyệt hiện không cho lưu lựa chọn.');
      }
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

    document.querySelectorAll('a[href^="#"]').forEach(link => {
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

    if (stripViewport && stripCounter && stripPrev && stripNext && plates.length) {
      const format = value => String(value).padStart(2, '0');
      const updateStrip = () => {
        const bounds = stripViewport.getBoundingClientRect();
        const visible = plates.flatMap((plate, index) => {
          const rect = plate.getBoundingClientRect();
          const shown = Math.min(rect.right, bounds.right) - Math.max(rect.left, bounds.left);
          return shown >= rect.width / 2 ? [index + 1] : [];
        });
        if (visible.length) {
          const first = format(visible[0]);
          const last = format(visible[visible.length - 1]);
          stripCounter.textContent = `${first === last ? first : `${first}-${last}`} / ${format(plates.length)}`;
        }
        stripPrev.disabled = stripViewport.scrollLeft < 2;
        stripNext.disabled = stripViewport.scrollLeft + stripViewport.clientWidth >= stripViewport.scrollWidth - 2;
      };
      const shiftStrip = direction => stripViewport.scrollBy({
        left: direction * stripViewport.clientWidth * 0.78,
        behavior: prefersReduced ? 'instant' : 'smooth'
      });
      stripPrev.addEventListener('click', () => shiftStrip(-1));
      stripNext.addEventListener('click', () => shiftStrip(1));
      stripViewport.addEventListener('scroll', updateStrip, { passive: true });
      window.addEventListener('resize', updateStrip, { passive: true });
      updateStrip();
    }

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

    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  }
  initMotion();
})();
