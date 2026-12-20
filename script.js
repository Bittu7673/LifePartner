(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const screens = ["intro", "questions", "proposal", "celebration", "final"];
  const questions = [
    { title: "What makes our conversations special?", options: ["Our silly jokes and laughter", "Sharing little everyday stories", "The way we understand each other", "Honestly, a little bit of everything"] },
    { title: "If we met tomorrow, what would you enjoy most?", options: ["A peaceful walk at sunset", "Coffee and a long conversation", "A shy first meeting with lots of smiles", "Anywhere, as long as we're together"] },
    { title: "What makes a beautiful future to you?", options: ["Exploring new places together", "Talking and laughing about little things", "Supporting each other through everything", "Growing together, one day at a time"] }
  ];

  let questionIndex = 0;
  let selectedAnswer = null;
  let answers = [];
  let noCount = 0;
  Create a 20-second, ultra-realistic, live-action cinematic romantic video in 16:9 aspect ratio, 4K or highest available resolution.

**IMPORTANT: DIRECT CONTINUATION OF VIDEO 1**

This video must begin from the exact final scene of Video 1.

Use the same two uploaded reference photographs:
- Male identity reference: Preserve the exact real face, hairstyle, beard, skin tone and body proportions.
- Female identity reference: Preserve the exact real face, facial features, skin tone and body proportions.

If a final-frame reference from Video 1 is available, use it as the starting-frame reference for this video. Recreate the exact same pose, camera angle, character positions and environment.

**EXACT OUTFIT CONTINUITY — NO CHANGES:**

Male:
- Same olive/khaki green jacket.
- Same black high-neck T-shirt.
- Same loose black trousers.
- Same beige Crocs-style clogs.
- Same hairstyle and beard.

Female:
- Same casual T-shirt.
- Same baggy jeans.
- Same soft neutral beige/taupe hijab.
- Same footwear and appearance.

**LOCATION:**
Exactly the same authentic Indian riverside from Video 1. Wide flowing river, sandy riverbank path, lush green vegetation, distant wooden boats and warm golden sunset. Maintain the same sunlight direction and colour.

**SECOND-BY-SECOND ACTION:**

0–4 seconds:
Begin with the exact ending composition of Video 1. The man is kneeling on one knee, holding out the red rose. The girl smiles shyly, looks at the rose and then looks into his eyes. Maintain the emotional atmosphere.

4–7 seconds:
The girl gently reaches forward and accepts the red rose from his hand. Capture her natural smile and his happy, relieved expression. Their movements should be subtle and realistic.

7–10 seconds:
The man slowly stands up. They face each other, smiling warmly. The girl holds the same red rose close to herself. A gentle breeze moves her hijab naturally.

10–14 seconds:
They exchange a shy, happy glance and begin walking side by side along the riverside path. The man walks beside her, and she holds the rose. Their expressions should feel genuine, not staged.

14–17 seconds:
Camera moves behind them in a smooth cinematic tracking shot as they walk together. A few delicate rose petals drift gently through the air. Keep the effect subtle and realistic.

17–20 seconds:
Transition into a beautiful wide cinematic sunset shot. The couple continues walking together along the riverbank, with their silhouettes softly illuminated by the golden sunlight. The camera slowly pulls back, revealing the river, trees and peaceful landscape.

**CAMERA AND VISUAL QUALITY:**
Photorealistic live-action cinema, realistic human movement, natural facial expressions, detailed skin texture, cinematic depth of field, smooth tracking shots, soft golden-hour light and premium film-like colour grading.

**AUDIO:**
Continue the same soft romantic instrumental music style from Video 1. No dialogue, no voice-over and no distracting sound effects.

**STRICT CONTINUITY RULES:**
- Do not change either person's face or identity.
- Do not change their outfits, hairstyle or hijab.
- Keep the same riverside location and sunset lighting.
- Keep the same red rose.
- Do not introduce additional characters.
- Avoid unnatural hand movements, distorted fingers or exaggerated expressions.

No text, subtitles, captions, logos or watermarks.

The final feeling should be peaceful, heartfelt, hopeful and cinematic — like the beginning of a beautiful love story.

  function showScreen(name) {
    screens.forEach(id => $(id).classList.toggle("active", id === name));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function renderQuestion() {
    const q = questions[questionIndex];
    selectedAnswer = null;
    $("questionCount").textContent = `QUESTION ${questionIndex + 1} OF ${questions.length}`;
    $("progressFill").style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
    $("questionTitle").textContent = q.title;
    $("answerHint").textContent = "";
    $("nextQuestionBtn").disabled = true;
    $("nextQuestionBtn").innerHTML = questionIndex === questions.length - 1 ? "Continue to the surprise <span>→</span>" : "Continue <span>→</span>";
    const answersBox = $("answers");
    answersBox.replaceChildren();
    q.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-option";
      button.textContent = option;
      button.addEventListener("click", () => {
        selectedAnswer = index;
        answersBox.querySelectorAll(".answer-option").forEach(el => el.classList.remove("selected"));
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
      // Sound/autoplay policies vary by browser. The visible play control remains available.
      video.play().catch(() => {});
    }
  });

  Create a 20-second, ultra-realistic, live-action cinematic romantic video in 16:9 aspect ratio, 4K or highest available resolution.

**IMPORTANT: DIRECT CONTINUATION OF VIDEO 1**

This video must begin from the exact final scene of Video 1.

Use the same two uploaded reference photographs:
- Male identity reference: Preserve the exact real face, hairstyle, beard, skin tone and body proportions.
- Female identity reference: Preserve the exact real face, facial features, skin tone and body proportions.

If a final-frame reference from Video 1 is available, use it as the starting-frame reference for this video. Recreate the exact same pose, camera angle, character positions and environment.

**EXACT OUTFIT CONTINUITY — NO CHANGES:**

Male:
- Same olive/khaki green jacket.
- Same black high-neck T-shirt.
- Same loose black trousers.
- Same beige Crocs-style clogs.
- Same hairstyle and beard.

Female:
- Same casual T-shirt.
- Same baggy jeans.
- Same soft neutral beige/taupe hijab.
- Same footwear and appearance.

**LOCATION:**
Exactly the same authentic Indian riverside from Video 1. Wide flowing river, sandy riverbank path, lush green vegetation, distant wooden boats and warm golden sunset. Maintain the same sunlight direction and colour.

**SECOND-BY-SECOND ACTION:**

0–4 seconds:
Begin with the exact ending composition of Video 1. The man is kneeling on one knee, holding out the red rose. The girl smiles shyly, looks at the rose and then looks into his eyes. Maintain the emotional atmosphere.

4–7 seconds:
The girl gently reaches forward and accepts the red rose from his hand. Capture her natural smile and his happy, relieved expression. Their movements should be subtle and realistic.

7–10 seconds:
The man slowly stands up. They face each other, smiling warmly. The girl holds the same red rose close to herself. A gentle breeze moves her hijab naturally.

10–14 seconds:
They exchange a shy, happy glance and begin walking side by side along the riverside path. The man walks beside her, and she holds the rose. Their expressions should feel genuine, not staged.

14–17 seconds:
Camera moves behind them in a smooth cinematic tracking shot as they walk together. A few delicate rose petals drift gently through the air. Keep the effect subtle and realistic.

17–20 seconds:
Transition into a beautiful wide cinematic sunset shot. The couple continues walking together along the riverbank, with their silhouettes softly illuminated by the golden sunlight. The camera slowly pulls back, revealing the river, trees and peaceful landscape.

**CAMERA AND VISUAL QUALITY:**
Photorealistic live-action cinema, realistic human movement, natural facial expressions, detailed skin texture, cinematic depth of field, smooth tracking shots, soft golden-hour light and premium film-like colour grading.

**AUDIO:**
Continue the same soft romantic instrumental music style from Video 1. No dialogue, no voice-over and no distracting sound effects.

**STRICT CONTINUITY RULES:**
- Do not change either person's face or identity.
- Do not change their outfits, hairstyle or hijab.
- Keep the same riverside location and sunset lighting.
- Keep the same red rose.
- Do not introduce additional characters.
- Avoid unnatural hand movements, distorted fingers or exaggerated expressions.

No text, subtitles, captions, logos or watermarks.

The final feeling should be peaceful, heartfelt, hopeful and cinematic — like the beginning of a beautiful love story.
    const video = $("celebrationVideo");
    video.currentTime = 0;
    video.play().catch(() => showToast("Tap play on the video to watch the celebration."));
  });

  Create a 20-second, ultra-realistic, live-action cinematic romantic video in 16:9 aspect ratio, 4K or highest available resolution.

**IMPORTANT: DIRECT CONTINUATION OF VIDEO 1**

This video must begin from the exact final scene of Video 1.

Use the same two uploaded reference photographs:
- Male identity reference: Preserve the exact real face, hairstyle, beard, skin tone and body proportions.
- Female identity reference: Preserve the exact real face, facial features, skin tone and body proportions.

If a final-frame reference from Video 1 is available, use it as the starting-frame reference for this video. Recreate the exact same pose, camera angle, character positions and environment.

**EXACT OUTFIT CONTINUITY — NO CHANGES:**

Male:
- Same olive/khaki green jacket.
- Same black high-neck T-shirt.
- Same loose black trousers.
- Same beige Crocs-style clogs.
- Same hairstyle and beard.

Female:
- Same casual T-shirt.
- Same baggy jeans.
- Same soft neutral beige/taupe hijab.
- Same footwear and appearance.

**LOCATION:**
Exactly the same authentic Indian riverside from Video 1. Wide flowing river, sandy riverbank path, lush green vegetation, distant wooden boats and warm golden sunset. Maintain the same sunlight direction and colour.

**SECOND-BY-SECOND ACTION:**

0–4 seconds:
Begin with the exact ending composition of Video 1. The man is kneeling on one knee, holding out the red rose. The girl smiles shyly, looks at the rose and then looks into his eyes. Maintain the emotional atmosphere.

4–7 seconds:
The girl gently reaches forward and accepts the red rose from his hand. Capture her natural smile and his happy, relieved expression. Their movements should be subtle and realistic.

7–10 seconds:
The man slowly stands up. They face each other, smiling warmly. The girl holds the same red rose close to herself. A gentle breeze moves her hijab naturally.

10–14 seconds:
They exchange a shy, happy glance and begin walking side by side along the riverside path. The man walks beside her, and she holds the rose. Their expressions should feel genuine, not staged.

14–17 seconds:
Camera moves behind them in a smooth cinematic tracking shot as they walk together. A few delicate rose petals drift gently through the air. Keep the effect subtle and realistic.

17–20 seconds:
Transition into a beautiful wide cinematic sunset shot. The couple continues walking together along the riverbank, with their silhouettes softly illuminated by the golden sunlight. The camera slowly pulls back, revealing the river, trees and peaceful landscape.

**CAMERA AND VISUAL QUALITY:**
Photorealistic live-action cinema, realistic human movement, natural facial expressions, detailed skin texture, cinematic depth of field, smooth tracking shots, soft golden-hour light and premium film-like colour grading.

**AUDIO:**
Continue the same soft romantic instrumental music style from Video 1. No dialogue, no voice-over and no distracting sound effects.

**STRICT CONTINUITY RULES:**
- Do not change either person's face or identity.
- Do not change their outfits, hairstyle or hijab.
- Keep the same riverside location and sunset lighting.
- Keep the same red rose.
- Do not introduce additional characters.
- Avoid unnatural hand movements, distorted fingers or exaggerated expressions.

No text, subtitles, captions, logos or watermarks.

The final feeling should be peaceful, heartfelt, hopeful and cinematic — like the beginning of a beautiful love story.
    const messages = [
      "That's completely okay. Take your time. ❤️",
      "No pressure at all — your feelings matter. ❤️",
      "You can be honest with me. There's no rush. 🌷"
    ];
    $("choiceMessage").textContent = messages[Math.min(noCount - 1, messages.length - 1)];
  });

  $("finalBtn").addEventListener("click", () => showScreen("final"));
  $("restartBtn").addEventListener("click", () => {
    $("proposalVideo").pause();
    $("celebrationVideo").pause();
    $("choiceMessage").textContent = "";
    noCount = 0;
    showScreen("intro");
  });

  setupVideo("proposalVideo", "proposalFallback");
  setupVideo("celebrationVideo", "celebrationFallback");
})();
