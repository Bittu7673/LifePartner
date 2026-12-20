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

    // Opens WhatsApp with the answers pre-filled. She must press Send.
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

  $("yesBtn").addEventListener("click", () => {
    sendAnswersToWhatsApp("YES ❤️");

    showScreen("celebration");

    const video = $("celebrationVideo");
    video.currentTime = 0;
    video.play().catch(() => {
      showToast("Tap play on the video to watch the celebration.");
    });
  });

  $("noBtn").addEventListener("click", () => {
    sendAnswersToWhatsApp("NOT YET 🙈");

    noCount += 1;
    const messages = [
      "That's completely okay. Take your time. ❤️",
      "No pressure at all — your feelings matter. ❤️",
      "You can be honest with me. There's no rush. 🌷"
    ];

    $("choiceMessage").textContent =
      messages[Math.min(noCount - 1, messages.length - 1)];
  });

  $("finalBtn").addEventListener("click", () => {
    showScreen("final");
  });

  $("restartBtn").addEventListener("click", () => {
    $("proposalVideo").pause();
    $("celebrationVideo").pause();
    $("choiceMessage").textContent = "";
    noCount = 0;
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
