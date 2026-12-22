/* ==========================================================================
   Salt++ — Synchronized Audio-Video Studio Showcase & Exclusive Audio Explorer
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Complete Dataset (All 13 Audio-Video Cases Preserved 100%)
     ------------------------------------------------------------------------ */
  const SHOWCASE_SLIDES = [
    {
      id: 'racecar',
      label: 'Race Car · 480p',
      title: 'Fast motion & engine sound at the same four-step budget (480p)',
      caption: 'Same prompt and seed. LTX-2 is bidirectional at 40 steps; OmniForcing and both Salt++ routes are causal at 4 steps. Click any panel\'s Audio chip to switch soundtracks seamlessly.',
      clips: [
        { name: 'LTX-2 Base', sub: 'bidirectional · 40 steps', src: 'static/videos/main480-2/ltx_2_base.mp4', poster: 'static/videos/main480-2/ltx_2_base.jpg', ours: false },
        { name: 'OmniForcing', sub: 'causal · 4 steps', src: 'static/videos/main480-2/omniforcing.mp4', poster: 'static/videos/main480-2/omniforcing.jpg', ours: false },
        { name: 'Salt++ (TF-dCM)', sub: 'causal · 4 steps', src: 'static/videos/main480-2/salt_tf_dcm_route.mp4', poster: 'static/videos/main480-2/salt_tf_dcm_route.jpg', ours: false },
        { name: 'Salt++ (AR–AR DMD)', sub: 'causal · 4 steps', src: 'static/videos/main480-2/salt_ar_ar_dmd_route.mp4', poster: 'static/videos/main480-2/salt_ar_ar_dmd_route.jpg', ours: true }
      ]
    },
    {
      id: 'coach960',
      label: 'Fitness Coach · 1664×960',
      title: '1664×960 scale-wise lip-synced speech in four total generator calls',
      caption: 'Two 480p + two 960p causal calls per block. Compare Salt++ 960p against 43-step bidirectional LTX-2, direct-960p OmniForcing, and 2× upscaled 480p.',
      clips: [
        { name: 'LTX-2 Base', sub: 'bidirectional · 40+3 steps', src: 'static/videos/hr960-0/ltx_2_base.mp4', poster: 'static/videos/hr960-0/ltx_2_base.jpg', ours: false },
        { name: 'OmniForcing', sub: 'direct 960p · 4 steps', src: 'static/videos/hr960-0/omniforcing.mp4', poster: 'static/videos/hr960-0/omniforcing.jpg', ours: false },
        { name: 'Salt++ 480p', sub: 'bilinear 2× · 4 steps', src: 'static/videos/hr960-0/salt_480p.mp4', poster: 'static/videos/hr960-0/salt_480p.jpg', ours: false },
        { name: 'Salt++ 960p', sub: '2 LR + 2 HR · 4 calls', src: 'static/videos/hr960-0/salt_960p.mp4', poster: 'static/videos/hr960-0/salt_960p.jpg', ours: true }
      ]
    },
    {
      id: 'wellness480',
      label: 'Wellness Host · 480p',
      title: 'Natural talking portrait & room ambience at 480p (4 steps)',
      caption: 'Joint speech synthesis and facial detail under a static daylight shot. Tap any Audio chip to compare voice clarity and lip-sync across models.',
      clips: [
        { name: 'LTX-2 Base', sub: 'bidirectional · 40 steps', src: 'static/videos/main480-0/ltx_2_base.mp4', poster: 'static/videos/main480-0/ltx_2_base.jpg', ours: false },
        { name: 'OmniForcing', sub: 'causal · 4 steps', src: 'static/videos/main480-0/omniforcing.mp4', poster: 'static/videos/main480-0/omniforcing.jpg', ours: false },
        { name: 'Salt++ (TF-dCM)', sub: 'causal · 4 steps', src: 'static/videos/main480-0/salt_tf_dcm_route.mp4', poster: 'static/videos/main480-0/salt_tf_dcm_route.jpg', ours: false },
        { name: 'Salt++ (AR–AR DMD)', sub: 'causal · 4 steps', src: 'static/videos/main480-0/salt_ar_ar_dmd_route.mp4', poster: 'static/videos/main480-0/salt_ar_ar_dmd_route.jpg', ours: true }
      ]
    }
  ];

  const EXPLORER_GROUPS = {
    main480: {
      cases: [
        {
          id: 'main480-0', title: 'Wellness host', ref: 'Paper Fig. 8',
          prompt: '[Shot 1][0.0s-5.0s]: A calm wellness-channel video in a sunlit living room. A Caucasian man in his late 60s with short white hair and a neatly trimmed white beard sits upright in a simple armchair... He looks directly into the lens, takes a small breath, and says in a warm, steady voice, "Rest is not a reward for finishing everything. Nothing is ever finished." The audio is his voice, a distant bird outside the window, and quiet room ambience.',
          clips: [
            { name: 'LTX-2 Base', sub: '40 steps', src: 'static/videos/main480-0/ltx_2_base.mp4', poster: 'static/videos/main480-0/ltx_2_base.jpg', ours: false },
            { name: 'OmniForcing', sub: '4 steps', src: 'static/videos/main480-0/omniforcing.mp4', poster: 'static/videos/main480-0/omniforcing.jpg', ours: false },
            { name: 'Salt++ (TF-dCM)', sub: '4 steps', src: 'static/videos/main480-0/salt_tf_dcm_route.mp4', poster: 'static/videos/main480-0/salt_tf_dcm_route.jpg', ours: false },
            { name: 'Salt++ (AR–AR DMD)', sub: '4 steps', src: 'static/videos/main480-0/salt_ar_ar_dmd_route.mp4', poster: 'static/videos/main480-0/salt_ar_ar_dmd_route.jpg', ours: true }
          ]
        },
        {
          id: 'main480-1', title: 'Studio speaker', ref: 'Paper Fig. 8',
          prompt: '[Shot 1][0.0s-5.0s]: In a professional grey-backdrop studio, a Caucasian man in his mid-30s with shoulder-length dark hair and a trimmed beard addresses the camera and says, "Being confident doesn\'t mean being certain. It means staying honest when you\'re not." Clear voice and faint studio ventilation.',
          clips: [
            { name: 'LTX-2 Base', sub: '40 steps', src: 'static/videos/main480-1/ltx_2_base.mp4', poster: 'static/videos/main480-1/ltx_2_base.jpg', ours: false },
            { name: 'OmniForcing', sub: '4 steps', src: 'static/videos/main480-1/omniforcing.mp4', poster: 'static/videos/main480-1/omniforcing.jpg', ours: false },
            { name: 'Salt++ (TF-dCM)', sub: '4 steps', src: 'static/videos/main480-1/salt_tf_dcm_route.mp4', poster: 'static/videos/main480-1/salt_tf_dcm_route.jpg', ours: false },
            { name: 'Salt++ (AR–AR DMD)', sub: '4 steps', src: 'static/videos/main480-1/salt_ar_ar_dmd_route.mp4', poster: 'static/videos/main480-1/salt_ar_ar_dmd_route.jpg', ours: true }
          ]
        },
        {
          id: 'main480-2', title: 'Race car', ref: 'Paper Fig. 9',
          prompt: 'A car is driving on a race track at high speed, appearing to be a sports car. The sound of the car engine revving and tires squealing fills the air as it accelerates around the track.',
          clips: [
            { name: 'LTX-2 Base', sub: '40 steps', src: 'static/videos/main480-2/ltx_2_base.mp4', poster: 'static/videos/main480-2/ltx_2_base.jpg', ours: false },
            { name: 'OmniForcing', sub: '4 steps', src: 'static/videos/main480-2/omniforcing.mp4', poster: 'static/videos/main480-2/omniforcing.jpg', ours: false },
            { name: 'Salt++ (TF-dCM)', sub: '4 steps', src: 'static/videos/main480-2/salt_tf_dcm_route.mp4', poster: 'static/videos/main480-2/salt_tf_dcm_route.jpg', ours: false },
            { name: 'Salt++ (AR–AR DMD)', sub: '4 steps', src: 'static/videos/main480-2/salt_ar_ar_dmd_route.mp4', poster: 'static/videos/main480-2/salt_ar_ar_dmd_route.jpg', ours: true }
          ]
        },
        {
          id: 'main480-3', title: 'Cat at a window', ref: 'Paper Fig. 9',
          prompt: 'A black cat is sitting on a cat tree platform, looking out of a window to the left. The cat meows as it gazes outside.',
          clips: [
            { name: 'LTX-2 Base', sub: '40 steps', src: 'static/videos/main480-3/ltx_2_base.mp4', poster: 'static/videos/main480-3/ltx_2_base.jpg', ours: false },
            { name: 'OmniForcing', sub: '4 steps', src: 'static/videos/main480-3/omniforcing.mp4', poster: 'static/videos/main480-3/omniforcing.jpg', ours: false },
            { name: 'Salt++ (TF-dCM)', sub: '4 steps', src: 'static/videos/main480-3/salt_tf_dcm_route.mp4', poster: 'static/videos/main480-3/salt_tf_dcm_route.jpg', ours: false },
            { name: 'Salt++ (AR–AR DMD)', sub: '4 steps', src: 'static/videos/main480-3/salt_ar_ar_dmd_route.mp4', poster: 'static/videos/main480-3/salt_ar_ar_dmd_route.jpg', ours: true }
          ]
        },
        {
          id: 'main480-4', title: 'Bald eagle', ref: 'Paper Fig. 8',
          prompt: 'A bald eagle with a white head and tail, and dark brown feathers covering the rest of its body, perches on a branch in a snowy landscape. Bird sounds, including chirping, fill the air.',
          clips: [
            { name: 'LTX-2 Base', sub: '40 steps', src: 'static/videos/main480-4/ltx_2_base.mp4', poster: 'static/videos/main480-4/ltx_2_base.jpg', ours: false },
            { name: 'OmniForcing', sub: '4 steps', src: 'static/videos/main480-4/omniforcing.mp4', poster: 'static/videos/main480-4/omniforcing.jpg', ours: false },
            { name: 'Salt++ (TF-dCM)', sub: '4 steps', src: 'static/videos/main480-4/salt_tf_dcm_route.mp4', poster: 'static/videos/main480-4/salt_tf_dcm_route.jpg', ours: false },
            { name: 'Salt++ (AR–AR DMD)', sub: '4 steps', src: 'static/videos/main480-4/salt_ar_ar_dmd_route.mp4', poster: 'static/videos/main480-4/salt_ar_ar_dmd_route.jpg', ours: true }
          ]
        },
        {
          id: 'main480-5', title: 'Rocky island', ref: 'Paper Fig. 8',
          prompt: 'An aerial view reveals a small island with a steep, rocky coastline where waves crash continuously and rhythmically against the rocks, creating a soothing ambiance.',
          clips: [
            { name: 'LTX-2 Base', sub: '40 steps', src: 'static/videos/main480-5/ltx_2_base.mp4', poster: 'static/videos/main480-5/ltx_2_base.jpg', ours: false },
            { name: 'OmniForcing', sub: '4 steps', src: 'static/videos/main480-5/omniforcing.mp4', poster: 'static/videos/main480-5/omniforcing.jpg', ours: false },
            { name: 'Salt++ (TF-dCM)', sub: '4 steps', src: 'static/videos/main480-5/salt_tf_dcm_route.mp4', poster: 'static/videos/main480-5/salt_tf_dcm_route.jpg', ours: false },
            { name: 'Salt++ (AR–AR DMD)', sub: '4 steps', src: 'static/videos/main480-5/salt_ar_ar_dmd_route.mp4', poster: 'static/videos/main480-5/salt_ar_ar_dmd_route.jpg', ours: true }
          ]
        },
        {
          id: 'main480-6', title: 'Coast', ref: 'Paper Fig. 4',
          prompt: 'A beautiful beach with large white cliffs on either side and a sandy shoreline. Ocean waves crash against the rocks at their base with a gentle breeze.',
          clips: [
            { name: 'LTX-2 Base', sub: '40 steps', src: 'static/videos/main480-6/ltx_2_base.mp4', poster: 'static/videos/main480-6/ltx_2_base.jpg', ours: false },
            { name: 'OmniForcing', sub: '4 steps', src: 'static/videos/main480-6/omniforcing.mp4', poster: 'static/videos/main480-6/omniforcing.jpg', ours: false },
            { name: 'Salt++ (TF-dCM)', sub: '4 steps', src: 'static/videos/main480-6/salt_tf_dcm_route.mp4', poster: 'static/videos/main480-6/salt_tf_dcm_route.jpg', ours: false },
            { name: 'Salt++ (AR–AR DMD)', sub: '4 steps', src: 'static/videos/main480-6/salt_ar_ar_dmd_route.mp4', poster: 'static/videos/main480-6/salt_ar_ar_dmd_route.jpg', ours: true }
          ]
        }
      ]
    },
    hr960: {
      cases: [
        {
          id: 'hr960-0', title: 'Fitness coach', ref: 'Paper Fig. 6 · 1664×960',
          prompt: '[Shot 1][0.0s-5.0s]: In a minimalist fitness studio with a neutral grey wall, a mature Black man in a maroon athletic shirt maintains direct eye contact and says in a calm, supportive voice, "You don\'t need more motivation; you need one smaller promise."',
          clips: [
            { name: 'LTX-2 Base', sub: '40 + 3 steps', src: 'static/videos/hr960-0/ltx_2_base.mp4', poster: 'static/videos/hr960-0/ltx_2_base.jpg', ours: false },
            { name: 'OmniForcing', sub: '4 steps · direct 960p', src: 'static/videos/hr960-0/omniforcing.mp4', poster: 'static/videos/hr960-0/omniforcing.jpg', ours: false },
            { name: 'Salt++ 480p', sub: '4 steps · bilinear 2×', src: 'static/videos/hr960-0/salt_480p.mp4', poster: 'static/videos/hr960-0/salt_480p.jpg', ours: false },
            { name: 'Salt++ 960p', sub: '2 LR + 2 HR (4 calls)', src: 'static/videos/hr960-0/salt_960p.mp4', poster: 'static/videos/hr960-0/salt_960p.jpg', ours: true }
          ]
        },
        {
          id: 'hr960-1', title: 'Wellness host (960p)', ref: 'Paper Fig. 12 · 1664×960',
          prompt: '[Shot 1][0.0s-5.0s]: A calm wellness-channel video in a sunlit living room. A Caucasian man in his late 60s says in a warm, steady voice, "Rest is not a reward for finishing everything. Nothing is ever finished."',
          clips: [
            { name: 'LTX-2 Base', sub: '40 + 3 steps', src: 'static/videos/hr960-1/ltx_2_base.mp4', poster: 'static/videos/hr960-1/ltx_2_base.jpg', ours: false },
            { name: 'OmniForcing', sub: '4 steps · direct 960p', src: 'static/videos/hr960-1/omniforcing.mp4', poster: 'static/videos/hr960-1/omniforcing.jpg', ours: false },
            { name: 'Salt++ 480p', sub: '4 steps · bilinear 2×', src: 'static/videos/hr960-1/salt_480p.mp4', poster: 'static/videos/hr960-1/salt_480p.jpg', ours: false },
            { name: 'Salt++ 960p', sub: '2 LR + 2 HR (4 calls)', src: 'static/videos/hr960-1/salt_960p.mp4', poster: 'static/videos/hr960-1/salt_960p.jpg', ours: true }
          ]
        }
      ]
    },
    ablation: {
      cases: [
        {
          id: 'ablation-0', title: 'Cherry-blossom garden (Score Context)', ref: 'Paper Fig. 7',
          prompt: 'A serene garden with cherry blossom trees, a traditional Japanese building, and a pond with clear water. Soft, gentle piano music plays throughout.',
          clips: [
            { name: 'TF-dCM', sub: 'consistency distillation', src: 'static/videos/ablation-0/tf_dcm.mp4', poster: 'static/videos/ablation-0/tf_dcm.jpg', ours: false },
            { name: 'BI–BI DMD', sub: 'both scores bidirectional', src: 'static/videos/ablation-0/bi_bi_dmd.mp4', poster: 'static/videos/ablation-0/bi_bi_dmd.jpg', ours: false },
            { name: 'BI–AR DMD', sub: 'fake score causal only', src: 'static/videos/ablation-0/bi_ar_dmd.mp4', poster: 'static/videos/ablation-0/bi_ar_dmd.jpg', ours: false },
            { name: 'AR–AR DMD (Ours)', sub: 'context aligned', src: 'static/videos/ablation-0/ar_ar_dmd.mp4', poster: 'static/videos/ablation-0/ar_ar_dmd.jpg', ours: true }
          ]
        },
        {
          id: 'ablation-1', title: 'Keyboard player (Score Context)', ref: 'Paper Fig. 7',
          prompt: 'A person is playing a keyboard, their hands pressing the keys as music fills the air. Music sheets are visible on the right side of the keyboard.',
          clips: [
            { name: 'TF-dCM', sub: 'consistency distillation', src: 'static/videos/ablation-1/tf_dcm.mp4', poster: 'static/videos/ablation-1/tf_dcm.jpg', ours: false },
            { name: 'BI–BI DMD', sub: 'both scores bidirectional', src: 'static/videos/ablation-1/bi_bi_dmd.mp4', poster: 'static/videos/ablation-1/bi_bi_dmd.jpg', ours: false },
            { name: 'BI–AR DMD', sub: 'fake score causal only', src: 'static/videos/ablation-1/bi_ar_dmd.mp4', poster: 'static/videos/ablation-1/bi_ar_dmd.jpg', ours: false },
            { name: 'AR–AR DMD (Ours)', sub: 'context aligned', src: 'static/videos/ablation-1/ar_ar_dmd.mp4', poster: 'static/videos/ablation-1/ar_ar_dmd.jpg', ours: true }
          ]
        },
        {
          id: 'ablation-2', title: 'Microphone host (Guidance Calibration)', ref: 'Paper Fig. 11', duo: true,
          prompt: 'A Black male in his 30s wearing white headphones sits behind a boom-mounted microphone and says in a calm, resonant tone, "It takes, sometimes, it takes these moments of extreme pain."',
          clips: [
            { name: 'Fixed Guidance 4.0', sub: 'inherited from CM', src: 'static/videos/ablation-2/fixed_guidance_4_0.mp4', poster: 'static/videos/ablation-2/fixed_guidance_4_0.jpg', ours: false },
            { name: 'Sampled U(1.0, 3.5)', sub: 'calibrated for DMD (Ours)', src: 'static/videos/ablation-2/sampled_u_1_0_3_5.mp4', poster: 'static/videos/ablation-2/sampled_u_1_0_3_5.jpg', ours: true }
          ]
        },
        {
          id: 'ablation-3', title: 'Studio speaker (Guidance Calibration)', ref: 'Paper Fig. 11', duo: true,
          prompt: 'A bald young Caucasian man in a dark grey studio says in a clear baritone: "What I mean is think about how he thinks about the markets... Think about how he thinks about public policy."',
          clips: [
            { name: 'Fixed Guidance 4.0', sub: 'inherited from CM', src: 'static/videos/ablation-3/fixed_guidance_4_0.mp4', poster: 'static/videos/ablation-3/fixed_guidance_4_0.jpg', ours: false },
            { name: 'Sampled U(1.0, 3.5)', sub: 'calibrated for DMD (Ours)', src: 'static/videos/ablation-3/sampled_u_1_0_3_5.mp4', poster: 'static/videos/ablation-3/sampled_u_1_0_3_5.jpg', ours: true }
          ]
        }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. Reusable Synchronized Multi-Clip Studio Player Factory
        (Exclusive 1-of-N Audio Switcher — zero overlapping voice cacophony!)
     ------------------------------------------------------------------------ */
  const allPlayers = [];

  function pauseOtherPlayers(except) {
    allPlayers.forEach(p => { if (p !== except) p.pauseAll(); });
  }

  function fmtTime(sec) {
    return isFinite(sec) ? sec.toFixed(2) + 's' : '0.00s';
  }

  function createStudioPlayer(opts) {
    const gridEl = opts.gridEl;
    const playBtn = opts.playBtn;
    const restartBtn = opts.restartBtn;
    const soundBtn = opts.soundBtn;
    const scrubber = opts.scrubber;
    const timeEl = opts.timeEl;

    let videos = [];
    let cards = [];
    let audibleIdx = 3; // Default to Ours (last clip)
    let soundOn = false;
    let playing = !!opts.autoplay;
    let inView = !!opts.autoplay;
    let scrubbing = false;

    const api = {
      load(clips, isDuo) {
        videos.forEach(v => v.pause());
        gridEl.innerHTML = '';
        gridEl.classList.toggle('is-duo', !!isDuo);
        if (isDuo) gridEl.classList.remove('is-4up');
        videos = [];
        cards = [];
        audibleIdx = clips.length - 1;

        clips.forEach((clip, i) => {
          const card = document.createElement('div');
          card.className = 'av-card' + (clip.ours ? ' is-ours' : '');

          const head = document.createElement('div');
          head.className = 'av-head';

          const meta = document.createElement('div');
          meta.className = 'av-meta';
          meta.innerHTML = `<span class="av-name">${escapeHTML(clip.name)}</span><span class="av-sub">${escapeHTML(clip.sub)}</span>`;

          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'audio-chip';
          chip.innerHTML = '<span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span><span>Audio</span>';
          chip.addEventListener('click', e => {
            e.stopPropagation();
            if (soundOn && audibleIdx === i) {
              soundOn = false;
            } else {
              audibleIdx = i;
              soundOn = true;
              if (!playing) {
                playing = true;
                pauseOtherPlayers(api);
              }
            }
            applyAudio();
            syncPlay();
          });

          head.appendChild(meta);
          head.appendChild(chip);

          const v = document.createElement('video');
          v.src = clip.src;
          v.poster = clip.poster;
          v.muted = true;
          v.loop = true;
          v.playsInline = true;
          v.preload = opts.autoplay ? 'auto' : 'metadata';
          v.addEventListener('click', () => {
            playing = !playing;
            if (playing) pauseOtherPlayers(api);
            syncPlay();
          });

          card.appendChild(head);
          card.appendChild(v);
          gridEl.appendChild(card);

          cards.push(card);
          videos.push(v);
        });

        scrubber.value = '0';
        applyAudio();
        syncPlay();
      },
      pauseAll() {
        playing = false;
        videos.forEach(v => v.pause());
        updateButtons();
      },
      setInView(v) {
        inView = v;
        syncPlay();
      },
      setGridMode(is4up) {
        if (!gridEl.classList.contains('is-duo')) {
          gridEl.classList.toggle('is-4up', is4up);
        }
      }
    };

    function applyAudio() {
      videos.forEach((v, i) => {
        const active = soundOn && i === audibleIdx;
        v.muted = !active;
        cards[i].classList.toggle('is-audible', active);
        const labelSpan = cards[i].querySelector('.audio-chip span:last-child');
        if (labelSpan) labelSpan.textContent = active ? 'Listening' : 'Audio';
      });
      soundBtn.classList.toggle('sound-on', soundOn);
      soundBtn.innerHTML = soundOn
        ? '<i class="fas fa-volume-high"></i> Sound On'
        : '<i class="fas fa-volume-xmark"></i> Turn Sound On';
    }

    function updateButtons() {
      playBtn.innerHTML = playing
        ? '<i class="fas fa-pause"></i> Pause'
        : '<i class="fas fa-play"></i> Play Together';
    }

    function syncPlay() {
      if (playing && inView) {
        const t = videos[0] ? videos[0].currentTime : 0;
        videos.forEach((v, i) => {
          if (i > 0 && Math.abs(v.currentTime - t) > 0.1) {
            try { v.currentTime = t; } catch (_) {}
          }
          v.play().catch(() => {});
        });
      } else {
        videos.forEach(v => v.pause());
      }
      updateButtons();
    }

    playBtn.addEventListener('click', () => {
      playing = !playing;
      if (playing) pauseOtherPlayers(api);
      syncPlay();
    });

    restartBtn.addEventListener('click', () => {
      videos.forEach(v => { try { v.currentTime = 0; } catch (_) {} });
      playing = true;
      pauseOtherPlayers(api);
      syncPlay();
    });

    soundBtn.addEventListener('click', () => {
      soundOn = !soundOn;
      if (soundOn && !playing) {
        playing = true;
        pauseOtherPlayers(api);
      }
      applyAudio();
      syncPlay();
    });

    scrubber.addEventListener('input', () => {
      scrubbing = true;
      const dur = (videos[0] && videos[0].duration) || 5.0;
      const target = (parseFloat(scrubber.value) / 1000) * dur;
      videos.forEach(v => { try { v.currentTime = target; } catch (_) {} });
      timeEl.textContent = `${fmtTime(target)} / ${fmtTime(dur)}`;
    });

    scrubber.addEventListener('change', () => { scrubbing = false; });

    function tick() {
      if (videos.length && !scrubbing && isFinite(videos[0].currentTime)) {
        const master = videos[0];
        const dur = master.duration || 5.0;
        if (playing && inView) {
          for (let i = 1; i < videos.length; i++) {
            if (Math.abs(master.currentTime - videos[i].currentTime) > 0.09) {
              try { videos[i].currentTime = master.currentTime; } catch (_) {}
            }
          }
        }
        scrubber.value = String(Math.round((master.currentTime / dur) * 1000));
        timeEl.textContent = `${fmtTime(master.currentTime)} / ${fmtTime(dur)}`;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    allPlayers.push(api);
    return api;
  }

  /* ------------------------------------------------------------------------
     3. Wire Hero Studio Showcase
     ------------------------------------------------------------------------ */
  const scPlayer = createStudioPlayer({
    gridEl: document.getElementById('showcase-grid'),
    playBtn: document.getElementById('sc-play-btn'),
    restartBtn: document.getElementById('sc-restart-btn'),
    soundBtn: document.getElementById('sc-sound-btn'),
    scrubber: document.getElementById('sc-scrubber'),
    timeEl: document.getElementById('sc-time'),
    autoplay: true
  });

  const slidePillsEl = document.getElementById('showcase-slide-pills');
  const scTitleEl = document.getElementById('showcase-title');
  const scCapEl = document.getElementById('showcase-caption');

  function loadSlide(idx) {
    const s = SHOWCASE_SLIDES[idx];
    scPlayer.load(s.clips, false);
    scTitleEl.textContent = s.title;
    scCapEl.textContent = s.caption;
    slidePillsEl.querySelectorAll('.slide-pill').forEach((b, i) => b.classList.toggle('active', i === idx));
  }

  SHOWCASE_SLIDES.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'slide-pill';
    b.textContent = s.label;
    b.addEventListener('click', () => loadSlide(i));
    slidePillsEl.appendChild(b);
  });
  loadSlide(0);

  document.querySelectorAll('[data-sc-layout]').forEach(btn => {
    btn.addEventListener('click', () => {
      const is4 = btn.dataset.scLayout === '4up';
      document.querySelectorAll('[data-sc-layout]').forEach(b => b.classList.toggle('active', b === btn));
      scPlayer.setGridMode(is4);
    });
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => scPlayer.setInView(es[0].isIntersecting), { threshold: 0.12 })
      .observe(document.getElementById('showcase'));
  }

  /* ------------------------------------------------------------------------
     4. Wire Full 13-Case Audio-Video Explorer
     ------------------------------------------------------------------------ */
  const expPlayer = createStudioPlayer({
    gridEl: document.getElementById('exp-grid'),
    playBtn: document.getElementById('exp-play-btn'),
    restartBtn: document.getElementById('exp-restart-btn'),
    soundBtn: document.getElementById('exp-sound-btn'),
    scrubber: document.getElementById('exp-scrubber'),
    timeEl: document.getElementById('exp-time'),
    autoplay: false
  });

  const expCasePillsEl = document.getElementById('exp-case-pills');
  const expTitleEl = document.getElementById('exp-case-title');
  const expRefEl = document.getElementById('exp-paper-ref');
  const expPromptEl = document.getElementById('exp-prompt-text');

  let activeGroup = 'main480';
  let activeCaseIdx = 0;

  function renderExplorerGroup() {
    const cases = EXPLORER_GROUPS[activeGroup].cases;
    expCasePillsEl.innerHTML = '';
    cases.forEach((c, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slide-pill' + (idx === activeCaseIdx ? ' active' : '');
      b.textContent = c.title;
      b.addEventListener('click', () => {
        activeCaseIdx = idx;
        renderExplorerGroup();
      });
      expCasePillsEl.appendChild(b);
    });
    const cur = cases[activeCaseIdx];
    expTitleEl.textContent = cur.title;
    expRefEl.textContent = cur.ref;
    expPromptEl.textContent = cur.prompt;
    expPlayer.load(cur.clips, !!cur.duo);
  }

  document.querySelectorAll('[data-exp-group]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeGroup = btn.dataset.expGroup;
      activeCaseIdx = 0;
      document.querySelectorAll('[data-exp-group]').forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderExplorerGroup();
    });
  });

  document.querySelectorAll('[data-exp-layout]').forEach(btn => {
    btn.addEventListener('click', () => {
      const is4 = btn.dataset.expLayout === '4up';
      document.querySelectorAll('[data-exp-layout]').forEach(b => b.classList.toggle('active', b === btn));
      expPlayer.setGridMode(is4);
    });
  });

  renderExplorerGroup();

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => expPlayer.setInView(es[0].isIntersecting), { threshold: 0.1 })
      .observe(document.getElementById('videos'));
  }

  /* ------------------------------------------------------------------------
     5. Method Tabs, Results Tabs, Ablation Tabs, Nav Scroll-Spy, Copy & Lightbox
     ------------------------------------------------------------------------ */
  function bindTabs(attr, prefix) {
    document.querySelectorAll(`[data-${attr}]`).forEach(tab => {
      tab.addEventListener('click', () => {
        const k = tab.getAttribute(`data-${attr}`);
        document.querySelectorAll(`[data-${attr}]`).forEach(t => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll(`[id^="${prefix}-"]`).forEach(p => {
          p.classList.toggle('active', p.id === `${prefix}-${k}`);
        });
      });
    });
  }

  bindTabs('method-tab', 'm');
  bindTabs('res-tab', 'res');
  bindTabs('abl-tab', 'abl');

  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const secs = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && secs.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-28% 0px -60% 0px', threshold: 0 });
    secs.forEach(s => spy.observe(s));
  }

  const copyBibBtn = document.getElementById('copy-bibtex-btn');
  if (copyBibBtn) {
    copyBibBtn.addEventListener('click', () => {
      const txt = document.getElementById('bibtex-code').textContent.trim();
      const done = () => {
        const orig = copyBibBtn.innerHTML;
        copyBibBtn.classList.add('copied');
        copyBibBtn.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(() => { copyBibBtn.classList.remove('copied'); copyBibBtn.innerHTML = orig; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done).catch(() => {});
      }
    });
  }

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbMeta = document.getElementById('lightbox-meta');
  const lbText = document.getElementById('lightbox-text');
  const lbClose = document.getElementById('lightbox-close');

  function closeLb() { lb.classList.remove('open'); document.body.style.overflow = ''; }
  if (lb) {
    lbClose.addEventListener('click', closeLb);
    lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });
    document.querySelectorAll('[data-zoom]').forEach(img => {
      img.addEventListener('click', () => {
        lbImg.src = img.getAttribute('src');
        lbImg.alt = img.getAttribute('alt') || 'Preview';
        lbMeta.textContent = img.dataset.meta || 'Salt++ Figure';
        lbText.textContent = img.dataset.caption || img.getAttribute('alt') || '';
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
  }

  function escapeHTML(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
})();
