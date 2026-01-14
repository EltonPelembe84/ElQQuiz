// ================== CONFIGURAÇÃO DA API ==================
const OPENAI_API_KEY = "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";

// ================== PROMPTS ==================
function buildTextPrompt(userText, question) {
  return `
You are a friendly English tutor for beginners.

Question:
"${question}"

Student answer:
"${userText}"

Rules:
- Never say it's wrong
- Praise confidence
- Correct gently
- Encourage speaking
- Portuguese allowed
- Short answer
`;
}

// ================== IA TEXTO ==================
async function analyzeTextWithAI(userText, question) {
  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer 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`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: buildTextPrompt(userText, question) }],
        temperature: 0.6
      })
    });

    const data = await res.json();
    return data.choices?.[0]?.message?.content || "Good job! Keep going 👍";
  } catch {
    return "Good job! Keep going 👍";
  }
}

// ================== DOM ==================
const dashboard = document.getElementById("dashboard");
const levelScreen = document.getElementById("levelScreen");
const levelTitle = document.getElementById("levelTitle");
const chat = document.getElementById("chat");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const backDashboard = document.getElementById("backDashboard");

const scoreEl = document.getElementById("score");
const summaryBox = document.getElementById("levelSummary");
const summaryText = document.getElementById("summaryText");
const btnHome = document.getElementById("btnHome");
const btnRepeat = document.getElementById("btnRepeat");
const btnNext = document.getElementById("btnNext");

const levelButtons = document.querySelectorAll(".level");

// ================== DADOS DOS NÍVEIS ==================
const levelsData = {
  level1: {
    title: "Level 1: Café ☕",
    next: "level2",
    conversation: [
      "Welcome to the café!",
      "What would you like to drink?",
      "Do you prefer coffee or tea?",
      "Small or large?",
      "Hot or cold?",
      "Do you want sugar?",
      "Milk or no milk?",
      "Would you like a snack?",
      "Cake or sandwich?",
      "Is this your first time here?",
      "Do you come here often?",
      "Morning or afternoon?",
      "Do you like this café?",
      "Is the music nice?",
      "Do you usually drink coffee?",
      "What is your favorite drink?",
      "Do you want takeaway?",
      "Cash or card?",
      "Would you like a receipt?",
      "Enjoy your drink!"
    ]
  },

  level2: {
    title: "Level 2: School 🎓",
    next: "level3",
    conversation: [
      "Welcome to school!",
      "What is your favorite subject?",
      "Do you like English?",
      "Who is your favorite teacher?",
      "Do you study every day?",
      "Do you like homework?",
      "What time does school start?",
      "What time does it end?",
      "Do you have many friends?",
      "Do you play sports?",
      "Do you like reading?",
      "Math or English?",
      "Do you study at home?",
      "Do you use a computer?",
      "Do you like exams?",
      "Do you ask questions in class?",
      "Do you work in groups?",
      "Do you like your school?",
      "What is difficult for you?",
      "Good job at school!"
    ]
  },

  level3: {
    title: "Level 3: Home 🏠",
    next: "level4",
    conversation: [
      "Welcome home!",
      "Who do you live with?",
      "Do you live with family?",
      "Do you cook at home?",
      "What do you eat at home?",
      "Do you watch TV?",
      "Do you use your phone a lot?",
      "Do you study at home?",
      "What time do you sleep?",
      "Do you wake up early?",
      "Do you help at home?",
      "Do you clean your room?",
      "Do you listen to music?",
      "Do you relax at home?",
      "Do you like your house?",
      "Do you have your own room?",
      "Do you read books?",
      "Do you play games?",
      "Do you rest on weekends?",
      "Home is important!"
    ]
  },

  level4: {
    title: "Level 4: Work 💼",
    next: "level5",
    conversation: [
      "Welcome to work!",
      "Do you have a job?",
      "What is your job?",
      "Do you like your job?",
      "Do you work full time?",
      "Do you work in an office?",
      "Do you work with people?",
      "Do you have a boss?",
      "Do you like your colleagues?",
      "Do you use a computer?",
      "Do you have meetings?",
      "Do you work in a team?",
      "Do you work alone?",
      "Do you enjoy your work?",
      "Is your job difficult?",
      "Do you learn new things?",
      "Do you work every day?",
      "Do you like Mondays?",
      "Do you rest on weekends?",
      "Great work!"
    ]
  },

  level5: {
    title: "Level 5: Shopping 🛒",
    next: "level6",
    conversation: [
      "Let's go shopping!",
      "Do you like shopping?",
      "Do you buy food?",
      "Do you buy clothes?",
      "Do you like markets?",
      "Do you go to malls?",
      "Do you compare prices?",
      "Do you use cash?",
      "Do you use card?",
      "Do you like discounts?",
      "Do you shop alone?",
      "Do you shop with friends?",
      "Do you buy online?",
      "Do you plan shopping?",
      "Do you save money?",
      "Do you like brands?",
      "Do you ask prices?",
      "Do you try clothes?",
      "Do you enjoy shopping?",
      "Nice shopping!"
    ]
  },

  level6: {
    title: "Level 6: Restaurant 🍽️",
    next: "level7",
    conversation: [
      "Welcome to the restaurant!",
      "Do you like eating out?",
      "Do you prefer lunch or dinner?",
      "Do you like fast food?",
      "Do you like healthy food?",
      "Do you read the menu?",
      "Do you ask recommendations?",
      "Do you order drinks?",
      "Do you like desserts?",
      "Do you eat meat?",
      "Do you eat vegetables?",
      "Do you eat with friends?",
      "Do you tip the waiter?",
      "Do you like this place?",
      "Is the food good?",
      "Is it expensive?",
      "Do you eat here often?",
      "Do you enjoy restaurants?",
      "Would you come back?",
      "Bon appétit!"
    ]
  },

  level7: {
    title: "Level 7: Travel ✈️",
    next: "level8",
    conversation: [
      "Let's travel!",
      "Do you like traveling?",
      "Do you travel often?",
      "Do you like airplanes?",
      "Do you like buses?",
      "Do you have a passport?",
      "Do you like hotels?",
      "Do you pack early?",
      "Do you like beaches?",
      "Do you like cities?",
      "Do you like nature?",
      "Do you take photos?",
      "Do you travel alone?",
      "Do you travel with family?",
      "Do you like new cultures?",
      "Do you try new food?",
      "Do you speak English?",
      "Do you feel excited?",
      "Do you like adventures?",
      "Happy travels!"
    ]
  },

  level8: {
    title: "Level 8: Vacation 🏖️",
    next: "level9",
    conversation: [
      "Vacation time!",
      "Do you like holidays?",
      "Do you rest on vacation?",
      "Do you travel far?",
      "Do you stay home?",
      "Do you relax?",
      "Do you sleep more?",
      "Do you go to the beach?",
      "Do you swim?",
      "Do you take photos?",
      "Do you meet friends?",
      "Do you enjoy free time?",
      "Do you read books?",
      "Do you watch movies?",
      "Do you forget work?",
      "Do you feel happy?",
      "Do you feel relaxed?",
      "Do you enjoy vacation?",
      "Do you want more days?",
      "Vacation is great!"
    ]
  },

  level9: {
    title: "Level 9: University 🏫",
    next: "level10",
    conversation: [
      "Welcome to university!",
      "Do you study here?",
      "What do you study?",
      "Do you like your course?",
      "Do you attend classes?",
      "Do you take notes?",
      "Do you read books?",
      "Do you use a computer?",
      "Do you do research?",
      "Do you work in groups?",
      "Do you have exams?",
      "Do you feel stressed?",
      "Do you manage time?",
      "Do you study at night?",
      "Do you like teachers?",
      "Do you ask questions?",
      "Do you have projects?",
      "Do you like learning?",
      "Do you plan the future?",
      "University is important!"
    ]
  },

  level10: {
    title: "Level 10: Party 🎉",
    next: null,
    conversation: [
      "Welcome to the party!",
      "Do you like parties?",
      "Do you dance?",
      "Do you listen to music?",
      "Do you sing?",
      "Do you meet friends?",
      "Do you enjoy celebrations?",
      "Do you eat snacks?",
      "Do you drink soda?",
      "Do you laugh a lot?",
      "Do you take photos?",
      "Do you talk to people?",
      "Do you feel happy?",
      "Do you relax?",
      "Do you stay late?",
      "Do you enjoy fun?",
      "Do you smile?",
      "Do you like birthdays?",
      "Do you like music?",
      "You completed ElQQuiz!"
    ]
  }
};

// ================== ESTADO ==================
let currentLevelKey = null;
let currentLevel = null;
let step = 0;
let stars = Number(localStorage.getItem("stars")) || 0;
let levelStars = 0;

// ================== UI ==================
function updateUI() {
  scoreEl.textContent = stars;
}

function addBubble(text, type) {
  const div = document.createElement("div");
  div.className = `bubble ${type}`;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;

  // 🔊 Bot fala automaticamente
  if (type === "bot") {
    speak(text);
  }
}


// ================== INICIAR ==================
function startConversation(levelKey) {
  currentLevelKey = levelKey;
  currentLevel = levelsData[levelKey];
  levelTitle.textContent = currentLevel.title;
  chat.innerHTML = "";
  step = 0;
  levelStars = 0;
  summaryBox.classList.add("hidden");
  addBubble(currentLevel.conversation[step], "bot");
}

// ================== ENVIO ==================
async function sendResponse() {
  const text = input.value.trim();
  if (!text) return;

  addBubble(text, "user");
  input.value = "";

  const feedback = await analyzeTextWithAI(text, currentLevel.conversation[step]);
  addBubble(feedback, "bot");

  if (text.split(" ").length >= 3) {
    stars += 5;
    levelStars += 5;
  }

  localStorage.setItem("stars", stars);
  updateUI();

  step++;
  if (currentLevel.conversation[step]) {
    addBubble(currentLevel.conversation[step], "bot");
  } else {
    finishLevel();
  }
}

// ================== FINAL ==================
function finishLevel() {
  summaryBox.classList.remove("hidden");
  summaryText.textContent = `⭐ Stars earned this level: ${levelStars}`;
  unlockNextLevel();
  btnNext.style.display = currentLevel.next ? "inline-block" : "none";
}

function unlockNextLevel() {
  if (!currentLevel.next) return;
  localStorage.setItem(currentLevel.next, "unlocked");

  document.querySelectorAll(".level").forEach(btn => {
    if (btn.dataset.level === currentLevel.next) {
      btn.classList.remove("locked");
      btn.classList.add("ready");
    }
  });
}

// ================== EVENTOS ==================
sendBtn.onclick = sendResponse;
input.addEventListener("keypress", e => e.key === "Enter" && sendResponse());

backDashboard.onclick = () => {
  levelScreen.classList.remove("active");
  dashboard.classList.add("active");
};

btnHome.onclick = backDashboard;
btnRepeat.onclick = () => startConversation(currentLevelKey);
btnNext.onclick = () => startConversation(currentLevel.next);

levelButtons.forEach(btn => {
  if (localStorage.getItem(btn.dataset.level)) {
    btn.classList.remove("locked");
    btn.classList.add("ready");
  }

  btn.onclick = () => {
    if (!btn.classList.contains("locked")) {
      dashboard.classList.remove("active");
      levelScreen.classList.add("active");
      startConversation(btn.dataset.level);
    }
  };
});

updateUI();

// ================== VOZ DO BOT (TTS) ==================
function speak(text) {
  if (!("speechSynthesis" in window)) return;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.9;   // mais lento para iniciantes
  utterance.pitch = 1;

  // escolhe uma voz em inglês se existir
  const voices = speechSynthesis.getVoices();
  const enVoice = voices.find(v => v.lang.includes("en"));
  if (enVoice) utterance.voice = enVoice;

  speechSynthesis.cancel(); // para não sobrepor
  speechSynthesis.speak(utterance);
}

//======================REPITIR VOZ DO TEXTO===================
const repeatVoiceBtn = document.getElementById("repeatVoice");
let lastBotText = "";

function addBubble(text, type) {
  const div = document.createElement("div");
  div.className = `bubble ${type}`;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;

  if (type === "bot") {
    lastBotText = text;
    speak(text);
  }
}

repeatVoiceBtn.onclick = () => {
  if (lastBotText) speak(lastBotText);
};

// ================== POLÍTICA DE PRIVACIDADE ==================
const policyScreen = document.getElementById("policyScreen");
const acceptPolicyBtn = document.getElementById("acceptPolicy");

function checkPolicy() {
  const accepted = localStorage.getItem("policyAccepted");
  if (accepted) {
    policyScreen.classList.remove("active");
    dashboard.classList.add("active");
  } else {
    policyScreen.classList.add("active");
    dashboard.classList.remove("active");
  }
}

acceptPolicyBtn.onclick = () => {
  localStorage.setItem("policyAccepted", "yes");
  policyScreen.classList.remove("active");
  dashboard.classList.add("active");
};

checkPolicy();
