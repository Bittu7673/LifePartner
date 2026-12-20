function startProposalSite() {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const questions = [
    {
      title: "What makes our conversations special?",
      options: [
        "Our silly jokes and laughter",
        "Sharing little everyday stories",
        "The way we understand each other",
        "Honestly, a little bit of everything"
      ]
    },
    {
      title: "If we met tomorrow, what would you enjoy most?",
      options: [
        "A peaceful walk at sunset",
        "Coffee and a long conversation",
        "A shy first meeting with lots of smiles",
        "Anywhere, as long as we're together"
      ]
    },
    {
      title: "What makes a beautiful future to you?",
      options: [
        "Exploring new places together",
        "Talking and laughing about little things",
        "Supporting each other through everything",
        "Growing together, one day at a time"
      ]
    }
  ];

  // Your WhatsApp number, with country code and no +, spaces or hyphens.
  const WHATSAPP_NUMBER = "918617027673";

  // Popups shown one by one each time "Not yet" is clicked.
  const guiltSteps = [
    { emoji: "🥺", title: "Why are you so cruel?",
      text: "I made this whole little story for you… and you pressed Not yet?",
      think: "Hmm, let me think 🤔", yes: "Okay, Yes ❤️" },
    { emoji: "🤔", title: "Think about your decision",
      text: "Are you really sure? Close your eyes, take a deep breath and think once more.",
      think: "Thinking… 🙈", yes: "I thought. Yes ❤️" },
    { emoji: "😢", title: "My heart just cracked a little",
      text: "Only one tiny word can fix it. Guess which one? 😅",
      think: "Still thinking 🙃", yes: "Fine, Yes ❤️" },
    { emoji: "🐶", title: "Look at this sad puppy face",
      text: "This is me right now. Please don't make the puppy cry.",
      think: "Poor puppy… 🥹", yes: "Yes, for the puppy ❤️" },
    { emoji: "🙏", title: "Pretty please?",
      text: "I promise to be a good listener and to never skip our good-morning chats.",
      think: "Hmm… 😏", yes: "Okay okay, Yes ❤️" },
    { emoji: "😂", title: "This button is officially broken",
      text: "It only works for Yes. Try the other one, it's much friendlier 😉",
      think: "Try again 😈", yes: "Yes ❤️" }
  ];

  let questionIndex = 0;
  let selectedAnswer = null;
  let answers = [];
  let noCount = 0;

  function showScreen(name) {
    ["intro", "questions", "proposal", "celebration", "wedding", "final"].forEach((id) => {
      $(id).classList.toggle("active", id === name);
    });
    if (name !== "wedding") clearShower();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  function sendAnswersToWhatsApp(response) {
    const questionLines = questions.map((question, index) => {
      const answerIndex = answers[index];
      const answer = answerIndex === undefined
        ? "Not answered"
        : question.options[answerIndex];

      return `${index + 1}. ${question.title}\n${answer}`;
    });

    const message = [
      "❤️ Someone has answered your proposal website!",
      "",
      ...questionLines,
      "",
      "💐 We even did the Mala Bodol!",
      `Her response: ${response}`
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  function renderQuestion() {
    const question = questions[questionIndex];

    selectedAnswer = null;
    $("questionCount").textContent =
      `QUESTION ${questionIndex + 1} OF ${questions.length}`;
    $("progressFill").style.width =
      `${((questionIndex + 1) / questions.length) * 100}%`;
    $("questionTitle").textContent = question.title;
    $("answerHint").textContent = "";
    $("nextQuestionBtn").disabled = true;
    $("nextQuestionBtn").innerHTML =
      questionIndex === questions.length - 1
        ? "Continue to the surprise <span>→</span>"
        : "Continue <span>→</span>";

    const answersBox = $("answers");
    answersBox.replaceChildren();

    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-option";
      button.textContent = option;

      button.addEventListener("click", () => {
        selectedAnswer = index;
        answersBox.querySelectorAll(".answer-option").forEach((item) => {
          item.classList.remove("selected");
        });
        button.classList.add("selected");
        $("nextQuestionBtn").disabled = false;
      });

      answersBox.appendChild(button);
    });
  }

  function setupVideo(videoId, fallbackId) {
    const video = $(videoId);
    const fallback = $(fallbackId);

    video.addEventListener("error", () => {
      video.classList.add("hidden");
      fallback.classList.remove("hidden");
    });

    video.addEventListener("loadeddata", () => {
      video.classList.remove("hidden");
      fallback.classList.add("hidden");
    });
  }

  /* ---------- Yes: go to celebration, second video plays automatically ---------- */
  function goYes() {
    closeGuilt();
    $("proposalVideo").pause();
    showScreen("celebration");

    const video = $("celebrationVideo");
    video.currentTime = 0;
    video.play().catch(() => {
      showToast("Tap play on the video to watch the celebration.");
    });
  }

  /* ---------- Not yet: guilt-trip popups ---------- */
  function openGuilt() {
    const step = guiltSteps[Math.min(noCount, guiltSteps.length - 1)];
    noCount += 1;

    $("guiltEmoji").textContent = step.emoji;
    $("guiltTitle").textContent = step.title;
    $("guiltText").textContent = step.text;
    $("guiltThink").textContent = step.think;
    $("guiltYes").textContent = step.yes;
    $("guiltModal").classList.remove("hidden");
    $("guiltYes").focus();
  }

  function closeGuilt() {
    $("guiltModal").classList.add("hidden");
  }

  function afterGuiltClosed() {
    closeGuilt();

    // The "Not yet" button hops away and Yes grows a little each time.
    const x = (Math.random() - 0.5) * 220;
    const y = (Math.random() - 0.5) * 140;
    $("noBtn").style.transform = `translate(${x}px, ${y}px)`;
    $("yesBtn").style.transform = `scale(${Math.min(1 + noCount * 0.06, 1.4)})`;
    $("choiceMessage").textContent = "Take your time… but I'm waiting 🥹";
  }

  $("noBtn").addEventListener("click", openGuilt);
  $("guiltThink").addEventListener("click", afterGuiltClosed);
  $("guiltYes").addEventListener("click", goYes);
  $("yesBtn").addEventListener("click", goYes);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !$("guiltModal").classList.contains("hidden")) {
      afterGuiltClosed();
    }
  });

  /* ---------- Flower rain, confetti and hearts ---------- */
  let showerTimer = 0;
  let waveTimer = 0;
  let heartTimer = 0;
  const reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function clearShower() {
    window.clearTimeout(showerTimer);
    window.clearInterval(waveTimer);
    window.clearInterval(heartTimer);
    $("shower").replaceChildren();
  }

  function petalWave(count) {
    const layer = $("shower");
    const icons = ["🌸", "🌺", "🌼", "🌹", "🏵️", "💮", "🌷", "🪷", "❤️", "✨"];
    for (let i = 0; i < count; i += 1) {
      if (layer.childElementCount > 260) return;
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.textContent = icons[Math.floor(Math.random() * icons.length)];
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.fontSize = `${16 + Math.random() * 22}px`;
      petal.style.animationDuration = `${4.5 + Math.random() * 4}s`;
      petal.style.animationDelay = `${Math.random() * 2.5}s`;
      petal.style.setProperty("--sway", `${Math.round(Math.random() * 180 - 90)}px`);
      petal.style.setProperty("--spin", `${Math.round((Math.random() * 2 - 1) * 540)}deg`);
      petal.addEventListener("animationend", () => petal.remove());
      layer.appendChild(petal);
    }
  }

  // Colourful paper confetti shot from the bottom corners of the screen.
  function confettiBurst(side) {
    const layer = $("shower");
    const colors = ["#ff4d6d", "#ffd166", "#06d6a0", "#4cc9f0", "#ff9f1c", "#f72585", "#ffffff"];
    const total = reducedMotion ? 14 : 46;
    for (let i = 0; i < total; i += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti";
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.left = side === "left" ? "3%" : "97%";
      piece.style.top = "82%";
      layer.appendChild(piece);

      const angle = (side === "left" ? 20 + Math.random() * 55 : 105 + Math.random() * 55) * Math.PI / 180;
      const speed = 220 + Math.random() * 320;
      const dx = Math.cos(angle) * speed;
      const dy = -Math.sin(angle) * speed;
      const spin = Math.round((Math.random() * 2 - 1) * 900);
      const anim = piece.animate([
        { transform: "translate(0, 0) rotate(0deg)", opacity: 1, easing: "ease-out" },
        { offset: 0.45, transform: `translate(${dx * 0.8}px, ${dy}px) rotate(${spin / 2}deg)`, opacity: 1, easing: "ease-in" },
        { transform: `translate(${dx * 1.1}px, ${dy + window.innerHeight * 0.95}px) rotate(${spin}deg)`, opacity: 0.9 }
      ], { duration: 2000 + Math.random() * 1400, fill: "forwards" });
      anim.onfinish = () => piece.remove();
    }
  }

  function startShower() {
    clearShower();
    petalWave(reducedMotion ? 18 : 70);
    // Keep the petals raining until she leaves this page.
    waveTimer = window.setInterval(() => petalWave(reducedMotion ? 8 : 34), 3200);
    // Hearts float up from the couple.
    heartTimer = window.setInterval(() => {
      const layer = $("shower");
      if (layer.childElementCount > 260) return;
      const heart = document.createElement("span");
      heart.className = "heart-rise";
      heart.textContent = ["❤️", "💖", "💕", "💗"][Math.floor(Math.random() * 4)];
      heart.style.left = `${25 + Math.random() * 50}%`;
      heart.style.fontSize = `${18 + Math.random() * 18}px`;
      heart.addEventListener("animationend", () => heart.remove());
      layer.appendChild(heart);
    }, 450);
  }

  /* ---------- Shehnai music ---------- */
  // Plays shehnai.mp3 if you add that file. Otherwise it plays a built-in shehnai-style tune.
  const shehnaiEl = $("shehnaiAudio");
  let shehnaiFile = null;          // becomes true/false once we know if shehnai.mp3 exists
  let shehnaiMuted = false;
  let weddingMusicOn = false;
  let audioCtx = null;
  let synth = null;
  let fileFade = 0;

  if (shehnaiEl) {
    shehnaiEl.addEventListener("canplay", () => { shehnaiFile = true; });
    shehnaiEl.addEventListener("error", () => { shehnaiFile = false; });
  }

  function getAudioContext() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function holdParam(param, t) {
    if (param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(t);
    else param.cancelScheduledValues(t);
  }

  function startSynth() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const SA = 293.66;     // the base note (Sa)
    const BEAT = 0.8;      // seconds per beat
    const t0 = ctx.currentTime + 0.1;
    const nodes = [];
    const state = { celebrate: false };

    const master = ctx.createGain();
    master.gain.setValueAtTime(0, t0);
    master.gain.linearRampToValueAtTime(shehnaiMuted ? 0 : 0.5, t0 + 2);
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp);
    comp.connect(ctx.destination);

    // A little echo, like a wedding hall.
    const dry = ctx.createGain();
    dry.connect(master);
    const echoIn = ctx.createGain();
    const delay = ctx.createDelay(1);
    delay.delayTime.value = 0.27;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.35;
    const damp = ctx.createBiquadFilter();
    damp.type = "lowpass";
    damp.frequency.value = 2600;
    const wet = ctx.createGain();
    wet.gain.value = 0.3;
    echoIn.connect(delay);
    delay.connect(damp);
    damp.connect(feedback);
    feedback.connect(delay);
    damp.connect(wet);
    wet.connect(master);

    // Soft drone (tanpura-like).
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.55;
    const droneLp = ctx.createBiquadFilter();
    droneLp.type = "lowpass";
    droneLp.frequency.value = 800;
    droneGain.connect(droneLp);
    droneLp.connect(dry);
    [[SA / 2, 0.12], [SA * 0.75, 0.08], [SA / 4, 0.12]].forEach(([freq, level]) => {
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = level;
      o.connect(g);
      g.connect(droneGain);
      o.start(t0);
      nodes.push(o);
    });

    // The reed voice: two detuned saw waves plus a square, shaped to sound nasal like a shehnai.
    const mix = ctx.createGain();
    mix.gain.value = 0.5;
    const oscs = [["sawtooth", -6, 0.45], ["sawtooth", 6, 0.45], ["square", 0, 0.18]].map(([type, detune, level]) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.detune.value = detune;
      o.frequency.value = SA;
      const g = ctx.createGain();
      g.gain.value = level;
      o.connect(g);
      g.connect(mix);
      o.start(t0);
      nodes.push(o);
      return o;
    });
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 250;
    const f1 = ctx.createBiquadFilter();
    f1.type = "peaking"; f1.frequency.value = 1100; f1.Q.value = 2.5; f1.gain.value = 10;
    const f2 = ctx.createBiquadFilter();
    f2.type = "peaking"; f2.frequency.value = 2300; f2.Q.value = 3; f2.gain.value = 6;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = 4200;
    const voice = ctx.createGain();
    voice.gain.value = 0;
    mix.connect(hp); hp.connect(f1); f1.connect(f2); f2.connect(lp); lp.connect(voice);
    voice.connect(dry);
    voice.connect(echoIn);

    // Vibrato
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 5.3;
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(0, t0);
    lfoGain.gain.setTargetAtTime(3.5, t0 + 2, 1);
    lfo.connect(lfoGain);
    oscs.forEach((o) => lfoGain.connect(o.frequency));
    lfo.start(t0);
    nodes.push(lfo);

    // Percussion for the celebration (dhak-like thump and tick).
    const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.1), ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    const percOut = ctx.createGain();
    percOut.gain.value = 0.55;
    percOut.connect(master);

    function thump(t) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(150, t);
      o.frequency.exponentialRampToValueAtTime(52, t + 0.14);
      g.gain.setValueAtTime(0.9, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      o.connect(g); g.connect(percOut);
      o.start(t); o.stop(t + 0.3);
    }
    function tick(t) {
      const src = ctx.createBufferSource();
      src.buffer = noise;
      const f = ctx.createBiquadFilter();
      f.type = "bandpass"; f.frequency.value = 3800; f.Q.value = 1.2;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.35, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      src.connect(f); f.connect(g); g.connect(percOut);
      src.start(t); src.stop(t + 0.08);
    }

    // The tune (a happy Bhoopali-style phrase). null = a short pause.
    const Re = 9 / 8, Ga = 5 / 4, Pa = 3 / 2, Dha = 5 / 3, Sa2 = 2, Re2 = 9 / 4, Ga2 = 5 / 2;
    const dha = 5 / 6;
    const melody = [
      [1, 2], [Re, 1], [Ga, 2], [Pa, 1], [Ga, 1], [Re, 1], [1, 2], [null, 1],
      [Ga, 1], [Pa, 1], [Dha, 2], [Pa, 1], [Ga, 1], [Re, 1], [Ga, 1], [1, 2], [null, 1],
      [dha, 1], [1, 1], [Re, 1], [Ga, 2], [Pa, 2], [Dha, 1], [Sa2, 2], [Dha, 1], [Pa, 2], [Ga, 1], [Re, 1], [1, 3], [null, 2],
      [Pa, 1], [Dha, 1], [Sa2, 1], [Re2, 2], [Ga2, 2], [Re2, 1], [Sa2, 1], [Dha, 1], [Pa, 2], [Ga, 1], [Re, 1], [1, 4], [null, 2]
    ];
    const pattern = ["K", "", "T", "", "K", "K", "T", "T"];
    let idx = 0;
    let nextNote = t0 + 1.5;
    let nextPerc = 0;
    let step = 0;

    function schedule() {
      const now = ctx.currentTime;
      while (nextNote < now + 1.2) {
        const [ratio, beats] = melody[idx];
        const t = nextNote;
        const dur = beats * BEAT;
        voice.gain.cancelScheduledValues(t);
        if (ratio === null) {
          voice.gain.setTargetAtTime(0, t, 0.04);
        } else {
          const f = SA * ratio;
          oscs.forEach((o) => o.frequency.setTargetAtTime(f, t, 0.05));
          voice.gain.setTargetAtTime(0.55, t, 0.015);
          voice.gain.setTargetAtTime(1, t + 0.06, 0.08);
          voice.gain.setTargetAtTime(0.6, t + dur - 0.09, 0.03);
        }
        nextNote += dur;
        idx = (idx + 1) % melody.length;
      }
      if (state.celebrate) {
        if (!nextPerc) nextPerc = now + 0.1;
        while (nextPerc < now + 1.2) {
          const hit = pattern[step % pattern.length];
          if (hit === "K") thump(nextPerc);
          if (hit === "T") tick(nextPerc);
          nextPerc += BEAT / 2;
          step += 1;
        }
      }
    }
    const timer = window.setInterval(schedule, 250);
    schedule();

    synth = {
      celebrate() { state.celebrate = true; },
      setMuted(muted) {
        holdParam(master.gain, ctx.currentTime);
        master.gain.setTargetAtTime(muted ? 0 : 0.5, ctx.currentTime, 0.1);
      },
      stop() {
        window.clearInterval(timer);
        holdParam(master.gain, ctx.currentTime);
        master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
        window.setTimeout(() => {
          nodes.forEach((n) => { try { n.stop(); } catch (e) { /* already stopped */ } });
          try { master.disconnect(); } catch (e) { /* ignore */ }
        }, 1500);
      }
    };
  }

  function startShehnai() {
    stopShehnai();
    weddingMusicOn = true;
    const bg = $("bgMusic");
    if (bg) bg.pause();

    if (shehnaiFile === true && shehnaiEl) {
      window.clearInterval(fileFade);
      shehnaiEl.currentTime = 0;
      shehnaiEl.volume = shehnaiMuted ? 0 : 0.85;
      shehnaiEl.play().catch(startSynth);
    } else {
      startSynth();
    }
  }

  function celebrateShehnai() {
    if (synth) synth.celebrate();
  }

  function stopShehnai() {
    weddingMusicOn = false;
    if (synth) { synth.stop(); synth = null; }
    if (shehnaiEl && !shehnaiEl.paused) {
      window.clearInterval(fileFade);
      fileFade = window.setInterval(() => {
        if (shehnaiEl.volume > 0.08) {
          shehnaiEl.volume = Math.max(0, shehnaiEl.volume - 0.08);
        } else {
          window.clearInterval(fileFade);
          shehnaiEl.pause();
        }
      }, 80);
    }
  }

  $("soundBtn").addEventListener("click", () => {
    shehnaiMuted = !shehnaiMuted;
    $("soundBtn").textContent = shehnaiMuted ? "🔇 Shehnai off" : "🔊 Shehnai on";
    if (synth) synth.setMuted(shehnaiMuted);
    if (shehnaiEl) shehnaiEl.volume = shehnaiMuted ? 0 : 0.85;
  });

  /* ---------- Mala Bodol scene ---------- */
  const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  let weddingRun = 0;

  const WALK = 145; // how far the bride walks toward the groom (SVG units)
  const wedIds = ["bride", "brideBob", "brideHead", "groom", "groomHead", "malaB", "malaG", "sceneHeart"];

  function setCaption(text) {
    $("weddingCaption").textContent = text;
  }

  function resetWedding() {
    weddingRun += 1;
    if (dragCleanup) dragCleanup();
    stopShehnai();
    wedIds.forEach((id) => {
      const el = $(id);
      if (el && el.getAnimations) el.getAnimations().forEach((a) => a.cancel());
    });
    $("malaB").style.transform = "translate(60px, 242px) scale(0.8)";
    $("malaG").style.transform = "translate(266px, 252px) scale(0.8)";
    $("weddingMessage").classList.remove("show");
    $("weddingNextBtn").classList.add("hidden");
    setCaption("");
    clearShower();
  }

  /* Let the person drag the bride's mala to the groom's neck. Resolves with where it was dropped. */
  let dragCleanup = null;

  function waitForGarland() {
    return new Promise((resolve) => {
      const svg = $("weddingSvg");
      const mala = $("malaB");
      const zone = $("dropZone");
      const stage = document.querySelector(".wedding-stage");
      const home = { x: 60 + WALK, y: 242 };
      const target = { x: 300, y: 176 };
      let pos = { x: home.x, y: home.y };
      let dragging = false;
      let returning = false;
      let offset = { x: 0, y: 0 };
      let moved = 0;
      let last = null;
      let idleTimer = 0;

      const place = (x, y, scale) => {
        pos = { x, y };
        mala.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      };
      const toSvg = (event) => {
        const m = svg.getScreenCTM();
        return new DOMPoint(event.clientX, event.clientY).matrixTransform(m.inverse());
      };
      const distToTarget = () => Math.hypot(pos.x - target.x, pos.y - target.y);

      mala.getAnimations().forEach((a) => a.cancel());
      place(home.x, home.y, 0.8);
      mala.classList.add("grabbable");
      stage.classList.add("drag-on");
      zone.style.opacity = "0.45";
      setCaption("Drag her mala to his neck 💐 (or just tap it)");
      idleTimer = window.setTimeout(() => {
        setCaption("Hold the garland and drag it to him 👆");
      }, 7000);

      function onDown(event) {
        if (returning) return;
        event.preventDefault();
        dragging = true;
        moved = 0;
        const p = toSvg(event);
        last = p;
        offset = { x: pos.x - p.x, y: pos.y - p.y };
        mala.setPointerCapture(event.pointerId);
        mala.classList.add("grabbing");
        place(pos.x, pos.y, 0.95);
      }

      function onMove(event) {
        if (!dragging) return;
        event.preventDefault();
        const p = toSvg(event);
        moved += Math.hypot(p.x - last.x, p.y - last.y);
        last = p;
        const x = Math.min(385, Math.max(15, p.x + offset.x));
        const y = Math.min(295, Math.max(40, p.y + offset.y));
        place(x, y, 0.95);
        zone.style.opacity = distToTarget() < 75 ? "1" : "0.45";
      }

      function onUp() {
        if (!dragging) return;
        dragging = false;
        mala.classList.remove("grabbing");
        const tapped = moved < 6;

        if (tapped || distToTarget() < 75) {
          finish();
          return;
        }

        // Dropped too far away: the garland floats back to her hands.
        returning = true;
        zone.style.opacity = "0.45";
        const from = `translate(${pos.x}px, ${pos.y}px) scale(0.95)`;
        const to = `translate(${home.x}px, ${home.y}px) scale(0.8)`;
        mala.animate([{ transform: from }, { transform: to }],
          { duration: 450, easing: "ease-out" }).finished
          .then(() => { place(home.x, home.y, 0.8); returning = false; })
          .catch(() => {});
      }

      function cleanup() {
        window.clearTimeout(idleTimer);
        mala.removeEventListener("pointerdown", onDown);
        mala.removeEventListener("pointermove", onMove);
        mala.removeEventListener("pointerup", onUp);
        mala.removeEventListener("pointercancel", onUp);
        mala.classList.remove("grabbable", "grabbing");
        stage.classList.remove("drag-on");
        zone.style.opacity = "0";
        dragCleanup = null;
      }

      function finish() {
        const where = { x: pos.x, y: pos.y };
        cleanup();
        resolve(where);
      }

      mala.addEventListener("pointerdown", onDown);
      mala.addEventListener("pointermove", onMove);
      mala.addEventListener("pointerup", onUp);
      mala.addEventListener("pointercancel", onUp);
      dragCleanup = cleanup;
    });
  }

  async function playWedding() {
    resetWedding();
    startShehnai(); // started right after her tap, so browsers allow the sound
    const run = weddingRun;
    const alive = () => run === weddingRun;

    try {
      setCaption("Here comes the bride… 💐");
      await sleep(900);
      if (!alive()) return;

      // 1. The bride walks to the groom carrying her mala.
      const walk = { duration: 2800, easing: "ease-in-out", fill: "forwards" };
      const bob = $("brideBob").animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-5px)" }],
        { duration: 300, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }
      );
      await Promise.all([
        $("bride").animate(
          [{ transform: "translateX(0)" }, { transform: `translateX(${WALK}px)` }], walk
        ).finished,
        $("malaB").animate(
          [{ transform: "translate(60px, 242px) scale(0.8)" },
           { transform: `translate(${60 + WALK}px, 242px) scale(0.8)` }], walk
        ).finished
      ]);
      bob.cancel();
      if (!alive()) return;

      // 2. YOU drag the bride's mala to the groom's neck.
      const drop = await waitForGarland();
      if (!alive()) return;
      setCaption("Perfect! 💐");

      const t1 = 1700;
      $("groomHead").animate([
        { transform: "translateY(0)" },
        { offset: 0.3, transform: "translateY(0)" },
        { offset: 0.5, transform: "translateY(12px)" },
        { offset: 0.85, transform: "translateY(12px)" },
        { transform: "translateY(0)" }
      ], { duration: t1, easing: "ease-in-out" });

      await $("malaB").animate([
        { transform: `translate(${drop.x}px, ${drop.y}px) scale(0.95)`, easing: "ease-out" },
        { offset: 0.45, transform: "translate(300px, 72px) scale(0.85)", easing: "ease-in" },
        { transform: "translate(300px, 190px) scale(1)" }
      ], { duration: t1, fill: "forwards" }).finished;
      if (!alive()) return;
      await sleep(700);
      if (!alive()) return;

      // 3. The groom takes his mala and garlands the bride.
      setCaption("And now he returns the love 🌹");
      await sleep(400);
      if (!alive()) return;

      const t2 = 2200;
      $("brideHead").animate([
        { transform: "translateY(0)" },
        { offset: 0.35, transform: "translateY(0)" },
        { offset: 0.55, transform: "translateY(10px)" },
        { offset: 0.85, transform: "translateY(10px)" },
        { transform: "translateY(0)" }
      ], { duration: t2, easing: "ease-in-out" });

      await $("malaG").animate([
        { transform: "translate(266px, 252px) scale(0.8)", easing: "ease-out" },
        { offset: 0.4, transform: "translate(238px, 124px) scale(0.88)", easing: "ease-in-out" },
        { offset: 0.65, transform: `translate(${60 + WALK}px, 92px) scale(0.85)`, easing: "ease-in" },
        { transform: `translate(${60 + WALK}px, 198px) scale(1)` }
      ], { duration: t2, fill: "forwards" }).finished;
      if (!alive()) return;

      // 4. Celebration: heart, flower rain, confetti, happy couple, drums and the cute message.
      setCaption("🎉 Shubho Mala Bodol! 🎉");
      $("sceneHeart").animate([
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "translateY(0)" }
      ], { duration: 900, fill: "forwards", easing: "ease-out" });
      $("brideBob").animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-9px)" }],
        { duration: 420, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }
      );
      $("groom").animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-9px)" }],
        { duration: 460, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }
      );
      celebrateShehnai();
      startShower();
      confettiBurst("left");
      confettiBurst("right");

      await sleep(600);
      if (!alive()) return;
      $("weddingMessage").classList.add("show");

      await sleep(1200);
      if (!alive()) return;
      confettiBurst("left");
      confettiBurst("right");

      await sleep(900);
      if (!alive()) return;
      $("weddingNextBtn").classList.remove("hidden");

      await sleep(2000);
      if (!alive()) return;
      confettiBurst("left");
      confettiBurst("right");
    } catch (error) {
      // An animation was cancelled (restart or leaving the page). Nothing to do.
    }
  }

  /* ---------- Navigation ---------- */
  $("startBtn").addEventListener("click", () => {
    getAudioContext(); // unlocks sound on phones for later
    questionIndex = 0;
    answers = [];
    renderQuestion();
    showScreen("questions");
  });

  $("nextQuestionBtn").addEventListener("click", () => {
    if (selectedAnswer === null) return;

    answers[questionIndex] = selectedAnswer;

    if (questionIndex < questions.length - 1) {
      questionIndex += 1;
      renderQuestion();
    } else {
      showScreen("proposal");

      const video = $("proposalVideo");
      video.currentTime = 0;
      video.play().catch(() => {
        // The visitor can use the visible video controls if autoplay is blocked.
      });
    }
  });

  // Celebration video page -> Mala Bodol scene
  $("finalBtn").addEventListener("click", () => {
    $("celebrationVideo").pause();
    showScreen("wedding");
    playWedding();
  });

  // Mala Bodol scene -> WhatsApp page
  $("weddingNextBtn").addEventListener("click", () => {
    weddingRun += 1;
    stopShehnai();
    showScreen("final");
    const bg = $("bgMusic");
    if (bg) bg.play().catch(() => {});
  });

  /* ---------- WhatsApp: only when this button is tapped ---------- */
  $("shareBtn").addEventListener("click", () => {
    sendAnswersToWhatsApp("YES ❤️");
  });

  $("restartBtn").addEventListener("click", () => {
    $("proposalVideo").pause();
    $("celebrationVideo").pause();
    $("choiceMessage").textContent = "";
    $("noBtn").style.transform = "";
    $("yesBtn").style.transform = "";
    noCount = 0;
    closeGuilt();
    resetWedding();
    showScreen("intro");
  });

  /* ---------- Optional background song (song.mp3 next to index.html) ---------- */
  const music = $("bgMusic");
  if (music) {
    music.volume = 0.4;
    $("startBtn").addEventListener("click", () => {
      music.play().catch(() => {});
    });
    ["proposalVideo", "celebrationVideo"].forEach((id) => {
      const v = $(id);
      v.addEventListener("play", () => music.pause());
      v.addEventListener("pause", () => { if (!v.ended && !weddingMusicOn) music.play().catch(() => {}); });
      v.addEventListener("ended", () => { if (!weddingMusicOn) music.play().catch(() => {}); });
    });
  }

  setupVideo("proposalVideo", "proposalFallback");
  setupVideo("celebrationVideo", "celebrationFallback");
}

// Run only after the HTML has been parsed, so the button elements exist.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startProposalSite, { once: true });
} else {
  startProposalSite();
}
