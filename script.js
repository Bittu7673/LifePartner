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

  /* ---------- Flower shower ---------- */
  let showerTimer = 0;

  function clearShower() {
    window.clearTimeout(showerTimer);
    $("shower").replaceChildren();
  }

  function startShower() {
    const layer = $("shower");
    layer.replaceChildren();

    const icons = ["🌸", "🌺", "🌼", "🌹", "🏵️", "💮", "🌷", "❤️", "✨"];
    const reduced = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = reduced ? 18 : 70;

    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.textContent = icons[Math.floor(Math.random() * icons.length)];
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.fontSize = `${16 + Math.random() * 20}px`;
      petal.style.animationDuration = `${4.5 + Math.random() * 4}s`;
      petal.style.animationDelay = `${Math.random() * 5}s`;
      petal.style.setProperty("--sway", `${Math.round(Math.random() * 160 - 80)}px`);
      petal.style.setProperty("--spin", `${Math.round((Math.random() * 2 - 1) * 540)}deg`);
      layer.appendChild(petal);
    }

    window.clearTimeout(showerTimer);
    showerTimer = window.setTimeout(clearShower, 14000);
  }

  /* ---------- Mala Bodol scene ---------- */
  const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  let weddingRun = 0;

  const WALK = 145; // how far the bride walks toward the groom (SVG units)
  const wedIds = ["bride", "brideBob", "brideHead", "groomHead", "malaB", "malaG", "sceneHeart"];

  function setCaption(text) {
    $("weddingCaption").textContent = text;
  }

  function resetWedding() {
    weddingRun += 1;
    if (dragCleanup) dragCleanup();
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

      // 4. Celebration: heart, flower shower and the cute message.
      setCaption("");
      $("sceneHeart").animate([
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "translateY(0)" }
      ], { duration: 900, fill: "forwards", easing: "ease-out" });
      startShower();

      await sleep(600);
      if (!alive()) return;
      $("weddingMessage").classList.add("show");

      await sleep(1500);
      if (!alive()) return;
      $("weddingNextBtn").classList.remove("hidden");
    } catch (error) {
      // An animation was cancelled (restart or leaving the page). Nothing to do.
    }
  }

  /* ---------- Navigation ---------- */
  $("startBtn").addEventListener("click", () => {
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
    showScreen("final");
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
      v.addEventListener("pause", () => { if (!v.ended) music.play().catch(() => {}); });
      v.addEventListener("ended", () => music.play().catch(() => {}));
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
