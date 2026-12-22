/* ==========================================================================
   Salt — Frame-Locked Dual Video Player, Live Video Curtain & 2/4/8-Step Matrix
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Sticky Nav Scroll-Spy
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
          }
        });
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach(s => spy.observe(s));
  }

  /* ------------------------------------------------------------------------
     2. Synchronized Cinema Showcase (Side-by-Side + Live Video Curtain Wipe)
     ------------------------------------------------------------------------ */
  const DEMO_CASES = [
    {
      id: 'umbrella',
      label: 'Rainy Evening',
      base: 'static/videos/umbrella_baseline.mp4',
      ours: 'static/videos/umbrella_ours.mp4',
      prompt: 'A couple in formal evening wear going home get caught in a heavy downpour with umbrellas, featuring a steady and smooth perspective.'
    },
    {
      id: 'stage',
      label: 'Trumpet Raccoon',
      base: 'static/videos/stage_baseline.mp4',
      ours: 'static/videos/stage_ours.mp4',
      prompt: 'A raccoon dressed in suit playing the trumpet, stage background.'
    },
    {
      id: 'reading',
      label: 'Gwen Watercolor',
      base: 'static/videos/reading_baseline.mp4',
      ours: 'static/videos/reading_ours.mp4',
      prompt: 'Gwen Stacy reading a book, watercolor painting.'
    },
    {
      id: 'plums',
      label: 'Macro Plums',
      base: 'static/videos/plums_baseline.mp4',
      ours: 'static/videos/plums_ours.mp4',
      prompt: 'Few big purple plums rotating on the turntable. Water drops appear on the skin during rotation. Isolated on white background. Close-up, macro.'
    }
  ];

  const casePillsEl = document.getElementById('case-pills');
  const promptEl = document.getElementById('cinema-prompt-text');
  const dualGrid = document.getElementById('dual-video-grid');
  const wipeWrap = document.getElementById('wipe-stage-wrap');
  const wipeStage = document.getElementById('wipe-stage');
  const wipeBeforeClip = document.getElementById('wipe-before-clip');
  const wipeLine = document.getElementById('wipe-line');

  const vBaseDual = document.getElementById('v-base-dual');
  const vOursDual = document.getElementById('v-ours-dual');
  const vBaseWipe = document.getElementById('v-base-wipe');
  const vOursWipe = document.getElementById('v-ours-wipe');

  const playBtn = document.getElementById('demo-play-btn');
  const restartBtn = document.getElementById('demo-restart-btn');
  const slowBtn = document.getElementById('demo-slow-btn');
  const scrubber = document.getElementById('demo-scrubber');
  const timeEl = document.getElementById('demo-time');

  let demoMode = 'dual'; // 'dual' | 'wipe'
  let demoPlaying = true;
  let demoSlow = false;
  let demoInView = true;
  let demoScrubbing = false;

  function activeDemoPair() {
    return demoMode === 'dual' ? [vBaseDual, vOursDual] : [vBaseWipe, vOursWipe];
  }

  function inactiveDemoPair() {
    return demoMode === 'dual' ? [vBaseWipe, vOursWipe] : [vBaseDual, vOursDual];
  }

  function fmtTime(sec) {
    if (!isFinite(sec)) return '0.00s';
    return sec.toFixed(2) + 's';
  }

  function updateDemoPlayUI() {
    if (!playBtn) return;
    playBtn.innerHTML = demoPlaying
      ? '<i class="fas fa-pause"></i> Pause'
      : '<i class="fas fa-play"></i> Play';
  }

  function syncDemoPlay() {
    inactiveDemoPair().forEach(v => v.pause());
    const pair = activeDemoPair();
    pair.forEach(v => { v.playbackRate = demoSlow ? 0.5 : 1.0; });
    if (demoPlaying && demoInView) {
      pair.forEach(v => v.play().catch(() => {}));
    } else {
      pair.forEach(v => v.pause());
    }
    updateDemoPlayUI();
  }

  function loadDemoCase(c) {
    [vBaseDual, vBaseWipe].forEach(v => { v.src = c.base; v.load(); });
    [vOursDual, vOursWipe].forEach(v => { v.src = c.ours; v.load(); });
    if (promptEl) promptEl.textContent = c.prompt;
    if (casePillsEl) {
      casePillsEl.querySelectorAll('.case-pill').forEach(p => {
        p.classList.toggle('active', p.dataset.case === c.id);
      });
    }
    if (scrubber) scrubber.value = '0';
    syncDemoPlay();
  }

  if (casePillsEl && vBaseDual) {
    DEMO_CASES.forEach(c => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'case-pill';
      btn.dataset.case = c.id;
      btn.textContent = c.label;
      btn.addEventListener('click', () => loadDemoCase(c));
      casePillsEl.appendChild(btn);
    });
    loadDemoCase(DEMO_CASES[0]);

    // Mode toggle (Side-by-Side vs Live Curtain Wipe)
    document.querySelectorAll('[data-demo-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.demoMode;
        if (nextMode === demoMode) return;
        const curT = activeDemoPair()[0].currentTime || 0;
        demoMode = nextMode;
        document.querySelectorAll('[data-demo-mode]').forEach(b => b.classList.toggle('active', b === btn));
        dualGrid.classList.toggle('hidden', demoMode !== 'dual');
        wipeWrap.classList.toggle('hidden', demoMode !== 'wipe');
        activeDemoPair().forEach(v => {
          try { v.currentTime = curT; } catch (_) {}
        });
        syncDemoPlay();
      });
    });

    // Transport controls
    playBtn.addEventListener('click', () => {
      demoPlaying = !demoPlaying;
      syncDemoPlay();
    });

    restartBtn.addEventListener('click', () => {
      activeDemoPair().forEach(v => { v.currentTime = 0; });
      demoPlaying = true;
      syncDemoPlay();
    });

    slowBtn.addEventListener('click', () => {
      demoSlow = !demoSlow;
      slowBtn.classList.toggle('active', demoSlow);
      activeDemoPair().forEach(v => { v.playbackRate = demoSlow ? 0.5 : 1.0; });
    });

    scrubber.addEventListener('input', () => {
      demoScrubbing = true;
      const pair = activeDemoPair();
      const dur = pair[0].duration || 5.06;
      const target = (parseFloat(scrubber.value) / 1000) * dur;
      pair.forEach(v => { try { v.currentTime = target; } catch (_) {} });
      timeEl.textContent = `${fmtTime(target)} / ${fmtTime(dur)}`;
    });

    scrubber.addEventListener('change', () => {
      demoScrubbing = false;
    });

    // Frame-lock loop via requestAnimationFrame
    function tickDemoSync() {
      const [master, follower] = activeDemoPair();
      const dur = master.duration || 5.06;
      if (!demoScrubbing && isFinite(master.currentTime)) {
        if (Math.abs(master.currentTime - follower.currentTime) > 0.06) {
          try { follower.currentTime = master.currentTime; } catch (_) {}
        }
        scrubber.value = String(Math.round((master.currentTime / dur) * 1000));
        timeEl.textContent = `${fmtTime(master.currentTime)} / ${fmtTime(dur)}`;
      }
      requestAnimationFrame(tickDemoSync);
    }
    requestAnimationFrame(tickDemoSync);

    // Live Video Curtain Drag
    let wipeDragging = false;
    function setWipePct(pct) {
      const clamped = Math.max(2, Math.min(98, pct));
      wipeBeforeClip.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
      wipeLine.style.left = `${clamped}%`;
    }
    function updateWipe(clientX) {
      const rect = wipeStage.getBoundingClientRect();
      setWipePct(((clientX - rect.left) / rect.width) * 100);
    }
    wipeStage.addEventListener('pointerdown', e => {
      wipeDragging = true;
      wipeStage.setPointerCapture(e.pointerId);
      updateWipe(e.clientX);
    });
    wipeStage.addEventListener('pointermove', e => {
      if (wipeDragging) updateWipe(e.clientX);
    });
    wipeStage.addEventListener('pointerup', e => {
      wipeDragging = false;
      if (wipeStage.hasPointerCapture(e.pointerId)) wipeStage.releasePointerCapture(e.pointerId);
    });
    wipeStage.addEventListener('pointercancel', () => { wipeDragging = false; });

    // Pause when scrolled out of viewport
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        demoInView = entries[0].isIntersecting;
        syncDemoPlay();
      }, { threshold: 0.1 });
      io.observe(document.getElementById('showcase'));
    }
  }

  /* ------------------------------------------------------------------------
     3. Self-Consistency 2 / 4 / 8 Euler Steps Matrix & Step-Stepper
     ------------------------------------------------------------------------ */
  const SC_SOURCES = {
    2: { dmd: 'static/videos/sc_euler_2step_dmd.mp4', scdmd: 'static/videos/sc_euler_2step_scdmd.mp4' },
    4: { dmd: 'static/videos/sc_euler_4step_dmd.mp4', scdmd: 'static/videos/sc_euler_4step_scdmd.mp4' },
    8: { dmd: 'static/videos/sc_euler_8step_dmd.mp4', scdmd: 'static/videos/sc_euler_8step_scdmd.mp4' }
  };

  const scMatrixWrap = document.getElementById('sc-matrix-wrap');
  const scStepperWrap = document.getElementById('sc-stepper-wrap');
  const scMatrixVideos = Array.from(document.querySelectorAll('#sc-matrix-wrap video'));
  const scStepDmd = document.getElementById('sc-step-dmd');
  const scStepScdmd = document.getElementById('sc-step-scdmd');
  const scStepDmdLabel = document.getElementById('sc-step-dmd-label');
  const scStepOursLabel = document.getElementById('sc-step-ours-label');

  const scPlayBtn = document.getElementById('sc-play-btn');
  const scRestartBtn = document.getElementById('sc-restart-btn');
  const scSlowBtn = document.getElementById('sc-slow-btn');
  const scScrubber = document.getElementById('sc-scrubber');
  const scTimeEl = document.getElementById('sc-time');

  let scMode = 'matrix'; // 'matrix' | 'stepper'
  let scPlaying = true;
  let scSlow = false;
  let scInView = false;
  let scScrubbing = false;

  function activeScVideos() {
    return scMode === 'matrix' ? scMatrixVideos : [scStepDmd, scStepScdmd];
  }

  function inactiveScVideos() {
    return scMode === 'matrix' ? [scStepDmd, scStepScdmd] : scMatrixVideos;
  }

  function syncScPlay() {
    inactiveScVideos().forEach(v => v.pause());
    const vids = activeScVideos();
    vids.forEach(v => { v.playbackRate = scSlow ? 0.5 : 1.0; });
    if (scPlaying && scInView) {
      vids.forEach(v => v.play().catch(() => {}));
    } else {
      vids.forEach(v => v.pause());
    }
    if (scPlayBtn) {
      scPlayBtn.innerHTML = scPlaying
        ? '<i class="fas fa-pause"></i> Pause All'
        : '<i class="fas fa-play"></i> Play All';
    }
  }

  if (scMatrixWrap && scStepDmd) {
    document.querySelectorAll('[data-sc-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.scMode;
        if (next === scMode) return;
        const curT = activeScVideos()[0].currentTime || 0;
        scMode = next;
        document.querySelectorAll('[data-sc-mode]').forEach(b => b.classList.toggle('active', b === btn));
        scMatrixWrap.classList.toggle('hidden', scMode !== 'matrix');
        scStepperWrap.classList.toggle('hidden', scMode !== 'stepper');
        activeScVideos().forEach(v => { try { v.currentTime = curT; } catch (_) {} });
        syncScPlay();
      });
    });

    // Step-Stepper preserves current timestamp when switching 2 <-> 4 <-> 8 NFE!
    document.querySelectorAll('[data-sc-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        const step = btn.dataset.scStep;
        const curT = scStepDmd.currentTime || 0;
        document.querySelectorAll('[data-sc-step]').forEach(b => b.classList.toggle('active', b === btn));
        scStepDmdLabel.textContent = `${step}-Step Euler`;
        scStepOursLabel.textContent = `${step}-Step Euler`;

        const src = SC_SOURCES[step];
        [
          [scStepDmd, src.dmd],
          [scStepScdmd, src.scdmd]
        ].forEach(([v, url]) => {
          v.src = url;
          v.load();
          v.addEventListener('loadedmetadata', function onMeta() {
            v.removeEventListener('loadedmetadata', onMeta);
            try { v.currentTime = Math.min(curT, (v.duration || 5.06) - 0.05); } catch (_) {}
            syncScPlay();
          });
        });
      });
    });

    scPlayBtn.addEventListener('click', () => {
      scPlaying = !scPlaying;
      syncScPlay();
    });

    scRestartBtn.addEventListener('click', () => {
      activeScVideos().forEach(v => { v.currentTime = 0; });
      scPlaying = true;
      syncScPlay();
    });

    scSlowBtn.addEventListener('click', () => {
      scSlow = !scSlow;
      scSlowBtn.classList.toggle('active', scSlow);
      activeScVideos().forEach(v => { v.playbackRate = scSlow ? 0.5 : 1.0; });
    });

    scScrubber.addEventListener('input', () => {
      scScrubbing = true;
      const vids = activeScVideos();
      const dur = vids[0].duration || 5.06;
      const target = (parseFloat(scScrubber.value) / 1000) * dur;
      vids.forEach(v => { try { v.currentTime = target; } catch (_) {} });
      scTimeEl.textContent = `${fmtTime(target)} / ${fmtTime(dur)}`;
    });

    scScrubber.addEventListener('change', () => { scScrubbing = false; });

    function tickScSync() {
      const vids = activeScVideos();
      const master = vids[0];
      const dur = master.duration || 5.06;
      if (!scScrubbing && isFinite(master.currentTime)) {
        for (let i = 1; i < vids.length; i++) {
          if (Math.abs(master.currentTime - vids[i].currentTime) > 0.08) {
            try { vids[i].currentTime = master.currentTime; } catch (_) {}
          }
        }
        scScrubber.value = String(Math.round((master.currentTime / dur) * 1000));
        scTimeEl.textContent = `${fmtTime(master.currentTime)} / ${fmtTime(dur)}`;
      }
      requestAnimationFrame(tickScSync);
    }
    requestAnimationFrame(tickScSync);

    if ('IntersectionObserver' in window) {
      const ioSc = new IntersectionObserver(entries => {
        scInView = entries[0].isIntersecting;
        syncScPlay();
      }, { threshold: 0.1 });
      ioSc.observe(document.getElementById('consistency'));
    }
  }

  /* ------------------------------------------------------------------------
     4. Tabbed Results & Ablation Tables
     ------------------------------------------------------------------------ */
  function bindTabGroup(groupAttr, panelPrefix) {
    document.querySelectorAll(`[data-${groupAttr}]`).forEach(tab => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute(`data-${groupAttr}`);
        document.querySelectorAll(`[data-${groupAttr}]`).forEach(t => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll(`[id^="${panelPrefix}-"]`).forEach(panel => {
          panel.classList.toggle('active', panel.id === `${panelPrefix}-${key}`);
        });
      });
    });
  }

  bindTabGroup('res-tab', 'res');
  bindTabGroup('abl-tab', 'abl');

  /* ------------------------------------------------------------------------
     5. Copy BibTeX & Image Lightbox
     ------------------------------------------------------------------------ */
  const copyBibBtn = document.getElementById('copy-bibtex-btn');
  if (copyBibBtn) {
    copyBibBtn.addEventListener('click', () => {
      const text = document.getElementById('bibtex-code').textContent.trim();
      const done = () => {
        const orig = copyBibBtn.innerHTML;
        copyBibBtn.classList.add('copied');
        copyBibBtn.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(() => {
          copyBibBtn.classList.remove('copied');
          copyBibBtn.innerHTML = orig;
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {});
      }
    });
  }

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbMeta = document.getElementById('lightbox-meta');
  const lbText = document.getElementById('lightbox-text');
  const lbClose = document.getElementById('lightbox-close');

  function closeLb() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (lb) {
    lbClose.addEventListener('click', closeLb);
    lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });

    document.querySelectorAll('[data-zoom]').forEach(img => {
      img.addEventListener('click', () => {
        lbImg.src = img.getAttribute('src');
        lbImg.alt = img.getAttribute('alt') || 'Preview';
        lbMeta.textContent = img.dataset.meta || 'Salt Figure';
        lbText.textContent = img.dataset.caption || img.getAttribute('alt') || '';
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
  }
})();
