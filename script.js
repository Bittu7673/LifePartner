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
    ["intro", "questions", "proposal", "celebration", "final"].forEach((id) => {
      $(id).classList.toggle("active", id === name);
    });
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

  $("finalBtn").addEventListener("click", () => {
    $("celebrationVideo").pause();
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
    showScreen("intro");
  });

  setupVideo("proposalVideo", "proposalFallback");
  setupVideo("celebrationVideo", "celebrationFallback");
}

// Run only after the HTML has been parsed, so the button elements exist.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startProposalSite, { once: true });
} else {
  startProposalSite();
}
