const zodiacData = [
    {
        "name": "Rat",
        "emoji": "&#128000;",
        "order": 1,
        "characteristics": "Clever, adaptable, resourceful",
        "answerNote": "Rat clues usually point to first place in the cycle, fast adaptation, and strategy that beats size.",
        "clues": [
            "I am the first animal in the Chinese zodiac cycle.",
            "I am small, quick, and known for adaptability.",
            "I am often active at night and have a long tail.",
            "I represent resourcefulness and clever thinking.",
            "Many stories describe me as winning with strategy instead of strength.",
            "I can live in many environments and react quickly to danger.",
            "In folklore, I am linked with opportunity and abundance.",
            "I remember pathways well and learn from experience.",
            "I am a rodent, but I lead the zodiac order.",
            "People often associate me with smart planning.",
            "I am good at finding an opening before others notice it.",
            "I am comfortable around grain stores, barns, and tight spaces.",
            "My symbolism depends more on timing than on force.",
            "I often serve as the clever starter in zodiac stories."
        ],
        "hints": [
            "I am a rodent.",
            "I come before the Ox.",
            "I am small but fast.",
            "I have a long tail.",
            "I often appear in city alleys and barns.",
            "My zodiac name has one syllable.",
            "I begin the 12-animal order.",
            "I am often linked with quick thinking at night."
        ]
    },
    {
        "name": "Ox",
        "emoji": "&#128046;",
        "order": 2,
        "characteristics": "Steady, diligent, dependable",
        "answerNote": "Ox clues usually combine field work, heavy strength, patience, and the second place in the cycle.",
        "clues": [
            "I am known for patience, endurance, and reliable work.",
            "Farmers have depended on me for strength in the field.",
            "I have a broad body and visible horns.",
            "I represent steady effort and discipline.",
            "I hold the second place in the zodiac cycle.",
            "I move carefully and do not rush decisions.",
            "My image is often used to symbolize honest labor.",
            "I am associated with practical thinking and persistence.",
            "I help people plow land in traditional agriculture.",
            "My nature is calm, grounded, and strong.",
            "I am built for pulling weight rather than moving fast.",
            "Many clues about me involve fields, loads, and long workdays.",
            "I represent progress made through consistency.",
            "My symbolic strength is useful and durable, not flashy."
        ],
        "hints": [
            "I am larger than the Rat.",
            "I work in fields.",
            "I have horns.",
            "People say I am dependable.",
            "My sound is often written as moo.",
            "I am a farm animal.",
            "I come right after the Rat.",
            "I am linked with plowing and steady effort."
        ]
    },
    {
        "name": "Tiger",
        "emoji": "&#128047;",
        "order": 3,
        "characteristics": "Brave, intense, commanding",
        "answerNote": "Tiger clues usually combine stripes, big-cat power, independence, and a bold emotional tone.",
        "clues": [
            "I am powerful, bold, and often called a ruler of the wild.",
            "My coat is marked with dark stripes.",
            "I am a strong hunter that moves with confidence.",
            "I hold the third place in the zodiac cycle.",
            "I symbolize courage and protective strength.",
            "I prefer independence over living in large groups.",
            "Many people connect me with bravery and authority.",
            "I can see well in low light.",
            "I am one of the largest cats in the world.",
            "My presence in stories often signals danger and majesty.",
            "I rely on stealth and force rather than on teamwork.",
            "People often use me as an image of fearless action.",
            "I change the tone of the zodiac from steady work to visible power.",
            "My clues often feel louder and sharper than Rabbit or Ox clues."
        ],
        "hints": [
            "I am a big cat.",
            "I have stripes.",
            "I live in forests and grasslands.",
            "People associate me with courage.",
            "I hunt alone.",
            "My forehead markings are said to resemble a kingly sign.",
            "I come after the Ox.",
            "My power is physical, feline, and direct."
        ]
    },
    {
        "name": "Rabbit",
        "emoji": "&#128007;",
        "order": 4,
        "characteristics": "Gentle, alert, graceful",
        "answerNote": "Rabbit clues usually point to long ears, cautious speed, refinement, and moon-related folklore.",
        "clues": [
            "I am gentle, quiet, and quick on my feet.",
            "I have long ears and a small tail.",
            "I am linked with grace, peace, and sensitivity.",
            "I hold the fourth place in the zodiac cycle.",
            "In Chinese legend, I am connected with the moon.",
            "I can jump quickly when I sense danger.",
            "I represent diplomacy and careful judgment.",
            "My nature is soft, but I stay alert.",
            "I am often associated with kindness and elegance.",
            "I am a herbivore known for speed and caution.",
            "I often appear in clues about soft strength instead of loud power.",
            "My symbolism values tact and good timing in social situations.",
            "I can disappear quickly instead of fighting head-on.",
            "Readers often remember me through moon folklore and long ears."
        ],
        "hints": [
            "I have long ears.",
            "I hop.",
            "I like carrots in popular stories.",
            "I am tied to the moon in folklore.",
            "I am smaller than a dog.",
            "I am a gentle herbivore.",
            "I come after the Tiger.",
            "My clues feel careful rather than aggressive."
        ]
    },
    {
        "name": "Dragon",
        "emoji": "&#128009;",
        "order": 5,
        "characteristics": "Majestic, ambitious, symbolic",
        "answerNote": "Dragon clues usually stand out because they move from ordinary animal facts into myth, weather, and ceremony.",
        "clues": [
            "I am the only mythical creature in the Chinese zodiac.",
            "I represent power, good fortune, and strong presence.",
            "I am linked with rain, clouds, and imperial symbolism.",
            "I hold the fifth place in the zodiac cycle.",
            "In many festivals, people celebrate me with dances and parades.",
            "I am considered especially auspicious in Chinese culture.",
            "My image often appears in art, architecture, and celebration.",
            "I am connected with leadership and ambition.",
            "I do not exist as an everyday real animal.",
            "I am often shown holding or chasing a pearl.",
            "Many clues about me sound legendary rather than biological.",
            "I bring a sense of scale and public ceremony to the cycle.",
            "My symbolism often combines luck with authority.",
            "When a clue mentions clouds and celebration together, it often points to me."
        ],
        "hints": [
            "I am legendary.",
            "I can fly in stories.",
            "I symbolize luck and strength.",
            "I appear in New Year celebrations.",
            "I am not a real farm or wild animal.",
            "I am the only mythical zodiac sign.",
            "I come after the Rabbit.",
            "My clues often involve clouds, rain, or a pearl."
        ]
    },
    {
        "name": "Snake",
        "emoji": "&#128013;",
        "order": 6,
        "characteristics": "Insightful, calm, strategic",
        "answerNote": "Snake clues usually point to stillness, slithering movement, observation, and transformation through shedding.",
        "clues": [
            "I move without legs and rely on flexible motion.",
            "I am associated with wisdom, patience, and strategy.",
            "I shed my skin as I grow.",
            "I hold the sixth place in the zodiac cycle.",
            "Some people fear me, but I usually avoid conflict.",
            "I represent observation, intuition, and restraint.",
            "My body is long and close to the ground.",
            "I can stay still for long periods before acting.",
            "In symbolism, I often suggest transformation and renewal.",
            "Some of my species carry venom.",
            "My clues often emphasize timing over speed.",
            "I am easier to recognize when the tone feels quiet and tactical.",
            "I am a reptile whose movement leaves no footprints.",
            "Many readers remember me through shedding, secrecy, and precision."
        ],
        "hints": [
            "I have no legs.",
            "I am a reptile.",
            "I shed my skin.",
            "I can be venomous.",
            "I use my tongue to sense my surroundings.",
            "I slither.",
            "I come after the Dragon.",
            "My clues often suggest stillness before action."
        ]
    },
    {
        "name": "Horse",
        "emoji": "&#128052;",
        "order": 7,
        "characteristics": "Energetic, free-spirited, loyal",
        "answerNote": "Horse clues usually combine hooves, travel, open movement, and a strong feeling of momentum.",
        "clues": [
            "I am known for speed, movement, and freedom.",
            "People have ridden with me for transport, work, and travel.",
            "I hold the seventh place in the zodiac cycle.",
            "I represent energy, independence, and momentum.",
            "I can run across plains with long, powerful strides.",
            "My image often suggests action and progress.",
            "I have been important in history, war, and trade.",
            "I am loyal but also spirited.",
            "I can sleep standing up.",
            "My hoofbeats are easy to recognize.",
            "I am more about motion than about heavy labor.",
            "Clues about distance, pace, or open fields often point to me.",
            "I dislike the feeling of being boxed in or held back.",
            "My symbolic role in the zodiac is full of movement and forward drive."
        ],
        "hints": [
            "People ride me.",
            "I have hooves.",
            "I run fast.",
            "My sound is often written as neigh.",
            "I help with travel and farm work.",
            "I live in stables and fields.",
            "I come after the Snake.",
            "My clues often involve freedom and distance."
        ]
    },
    {
        "name": "Goat",
        "emoji": "&#128016;",
        "order": 8,
        "characteristics": "Kind, artistic, peaceful",
        "answerNote": "Goat clues usually combine grazing life, calm social tone, and the softer side of zodiac symbolism.",
        "clues": [
            "I am gentle, social, and often linked with harmony.",
            "I can live in flocks and graze on grass.",
            "My coat or wool has long been useful to people.",
            "I hold the eighth place in the zodiac cycle.",
            "I represent kindness, patience, and artistic sensitivity.",
            "I can climb difficult terrain with steady balance.",
            "I am a familiar animal in hills, villages, and farms.",
            "Some breeds of me have curved horns.",
            "I am calm but persistent.",
            "My image is often used to express peaceful character.",
            "English speakers may also see my sign translated as Sheep or Ram.",
            "My clues often feel pastoral rather than dramatic.",
            "I suggest cooperation and taste more than competition.",
            "Rocky slopes, grazing, and gentle company often point to me."
        ],
        "hints": [
            "I graze on grass.",
            "I often live in groups.",
            "My sound is often written as baa.",
            "My coat can be used for clothing.",
            "Some people confuse me with a sheep.",
            "I am a farm animal.",
            "I come after the Horse.",
            "My sign is known for kindness and calm balance."
        ]
    },
    {
        "name": "Monkey",
        "emoji": "&#128018;",
        "order": 9,
        "characteristics": "Curious, witty, inventive",
        "answerNote": "Monkey clues usually point to climbing, hand skill, experimentation, and playful intelligence.",
        "clues": [
            "I am playful, curious, and quick to learn.",
            "I climb, jump, and use my hands skillfully.",
            "I hold the ninth place in the zodiac cycle.",
            "I represent wit, invention, and lively thinking.",
            "Stories often show me solving problems in unusual ways.",
            "I enjoy movement and exploration.",
            "I can live in trees and move with strong coordination.",
            "People often connect me with humor and fast reactions.",
            "I am more restless than many other zodiac animals.",
            "My intelligence often looks experimental rather than cautious.",
            "I am linked with imitation, tricks, and curiosity.",
            "Some readers think of famous monkey characters from literature when they see my clues.",
            "My sign rewards flexibility and improvisation.",
            "Hands, tails, climbing, and cleverness often point toward me."
        ],
        "hints": [
            "I like to climb.",
            "I use my hands well.",
            "I am often playful.",
            "I live in trees in many stories.",
            "People describe me as clever and mischievous.",
            "I have a tail.",
            "I come after the Goat.",
            "My clues often suggest curiosity and improvisation."
        ]
    },
    {
        "name": "Rooster",
        "emoji": "&#128019;",
        "order": 10,
        "characteristics": "Confident, precise, punctual",
        "answerNote": "Rooster clues usually combine dawn, visible self-presentation, and a strong sense of time and order.",
        "clues": [
            "I am known for confidence, timing, and sharp presence.",
            "My feathers can be bright and eye-catching.",
            "I hold the tenth place in the zodiac cycle.",
            "I often announce the start of the morning.",
            "I represent precision, punctuality, and visible self-expression.",
            "I live in farmyards and scratch at the ground.",
            "My voice carries across a quiet yard at dawn.",
            "I am associated with routine and alertness.",
            "People often notice my comb and upright posture.",
            "I suggest showing up clearly and on time.",
            "My clues may sound loud, orderly, or proudly presented.",
            "I am more about daily rhythm than about speed or stealth.",
            "Colorful display and exact timing often belong together in my sign.",
            "If a clue feels like a public announcement at sunrise, it may point to me."
        ],
        "hints": [
            "I crow in the morning.",
            "I have feathers and a comb.",
            "I live on farms.",
            "I help people think about sunrise.",
            "People describe me as punctual.",
            "I am a bird.",
            "I come after the Monkey.",
            "My clues often combine display with routine."
        ]
    },
    {
        "name": "Dog",
        "emoji": "&#128021;",
        "order": 11,
        "characteristics": "Loyal, honest, protective",
        "answerNote": "Dog clues usually combine guarding, companionship, fairness, and a serious idea of loyalty.",
        "clues": [
            "I am known for loyalty, protection, and trust.",
            "People have long kept me close to home and family.",
            "I hold the eleventh place in the zodiac cycle.",
            "I can guard a house and warn others with my voice.",
            "I represent honesty, fairness, and dependable care.",
            "My nose and hearing are often stronger than a human's.",
            "I am a familiar companion in daily life.",
            "My symbolism is active and watchful, not lazy.",
            "Many clues about me involve duty and protection.",
            "I can track scents and stay alert to danger.",
            "I am often described as faithful to the people I protect.",
            "My sign values trust more than display or mystery.",
            "Guarding, barking, and defending what matters often point to me.",
            "I bring a serious, loyal tone late in the zodiac order."
        ],
        "hints": [
            "I bark.",
            "I often guard homes.",
            "People call me loyal.",
            "I live very close to humans.",
            "My nose is excellent.",
            "I am a common household animal.",
            "I come after the Rooster.",
            "My clues often involve trust and protection."
        ]
    },
    {
        "name": "Pig",
        "emoji": "&#128022;",
        "order": 12,
        "characteristics": "Generous, sincere, easygoing",
        "answerNote": "Pig clues usually point to the last place in the cycle, a warm personality, and ideas of comfort or abundance.",
        "clues": [
            "I am the final animal in the Chinese zodiac cycle.",
            "I am linked with generosity, comfort, and abundance.",
            "I have a broad snout and a familiar farm image.",
            "I hold the twelfth place in the zodiac order.",
            "I represent openness, warmth, and straightforward living.",
            "Many people picture me in barns, pens, or muddy ground.",
            "My symbolism is fuller and softer than that of sharper signs.",
            "I often suggest good-hearted simplicity rather than calculation.",
            "I am associated with plenty and an easygoing mood.",
            "I finish the sequence after the Dog.",
            "My clues may mention roundness, comfort, or material fullness.",
            "I am often misunderstood as laziness when the sign is really about warmth and ease.",
            "Farm life and broad-snouted imagery are strong markers for me.",
            "If a clue sounds generous, sincere, and final in the order, it often points to me."
        ],
        "hints": [
            "I have a broad snout.",
            "I am linked with abundance.",
            "I live on farms.",
            "I am often pink in illustrations.",
            "I am the final zodiac animal.",
            "I am smarter than many people think.",
            "I come after the Dog.",
            "My clues often suggest comfort and fullness."
        ]
    }
];

let gameState = {
    currentZodiac: null,
    currentClueIndex: 0,
    usedClueIndices: [],
    score: 0,
    round: 1,
    hintsUsed: 0,
    gameStarted: false,
    selectedZodiac: null,
    showCombined: false
};

const elements = {
    score: document.getElementById("score"),
    round: document.getElementById("round"),
    hintsUsed: document.getElementById("hints-used"),
    clueDisplay: document.getElementById("clue-display"),
    zodiacOptions: document.getElementById("zodiac-options"),
    startBtn: document.getElementById("start-btn"),
    resetBtn: document.getElementById("reset-btn"),
    hintBtn: document.getElementById("hint-btn"),
    nextClueBtn: document.getElementById("next-clue-btn"),
    hintsContainer: document.getElementById("hints-container"),
    resultModal: document.getElementById("result-modal"),
    resultContent: document.getElementById("result-content"),
    zodiacKnowledge: document.getElementById("zodiac-knowledge"),
    detailedGrid: document.getElementById("detailed-zodiac-grid")
};

function initGame() {
    generateZodiacOptions();
    generateKnowledgeCards();
    generateDetailedZodiacCards();
    setupEventListeners();
    updateScoreDisplay();
}

function generateZodiacOptions() {
    if (!elements.zodiacOptions) {
        return;
    }

    elements.zodiacOptions.innerHTML = "";

    zodiacData.forEach((zodiac) => {
        const card = document.createElement("div");
        card.className = "zodiac-card";
        card.dataset.zodiac = zodiac.name;
        card.innerHTML = `
            <span class="zodiac-emoji">${zodiac.emoji}</span>
            <span class="zodiac-name">${zodiac.name}</span>
        `;
        card.addEventListener("click", () => selectZodiac(zodiac.name, card));
        elements.zodiacOptions.appendChild(card);
    });
}

function generateKnowledgeCards() {
    if (!elements.zodiacKnowledge) {
        return;
    }

    elements.zodiacKnowledge.innerHTML = "";

    zodiacData.forEach((zodiac) => {
        const card = document.createElement("a");
        card.className = "knowledge-card";
        card.href = getAnimalDetailPath(zodiac.name);
        card.setAttribute("aria-label", `Read more about the ${zodiac.name} in the Chinese zodiac`);
        card.innerHTML = `
            <div class="knowledge-emoji">${zodiac.emoji}</div>
            <div class="knowledge-name">${zodiac.name}</div>
            <div class="knowledge-year">${zodiac.order}${getOrdinalSuffix(zodiac.order)} animal</div>
        `;
        elements.zodiacKnowledge.appendChild(card);
    });
}

function generateDetailedZodiacCards() {
    if (!elements.detailedGrid) {
        return;
    }

    elements.detailedGrid.innerHTML = "";

    zodiacData.forEach((zodiac) => {
        const card = document.createElement("a");
        card.className = "detailed-zodiac-card";
        card.href = getAnimalDetailPath(zodiac.name);
        card.setAttribute("aria-label", `Open the full ${zodiac.name} zodiac guide`);
        card.innerHTML = `
            <span class="detailed-zodiac-emoji">${zodiac.emoji}</span>
            <div class="detailed-zodiac-name">${zodiac.name}</div>
            <div class="detailed-zodiac-order">${zodiac.order}${getOrdinalSuffix(zodiac.order)} in the cycle</div>
            <div class="detailed-zodiac-char">${zodiac.characteristics}</div>
        `;
        elements.detailedGrid.appendChild(card);
    });
}

function getOrdinalSuffix(number) {
    const lastDigit = number % 10;
    const lastTwoDigits = number % 100;

    if (lastDigit === 1 && lastTwoDigits !== 11) {
        return "st";
    }

    if (lastDigit === 2 && lastTwoDigits !== 12) {
        return "nd";
    }

    if (lastDigit === 3 && lastTwoDigits !== 13) {
        return "rd";
    }

    return "th";
}

function getAnimalDetailPath(name) {
    return `${name.toLowerCase()}-chinese-zodiac.html`;
}

function setupEventListeners() {
    if (elements.startBtn) {
        elements.startBtn.addEventListener("click", startGame);
    }

    if (elements.resetBtn) {
        elements.resetBtn.addEventListener("click", resetGame);
    }

    if (elements.hintBtn) {
        elements.hintBtn.addEventListener("click", showHint);
    }

    if (elements.nextClueBtn) {
        elements.nextClueBtn.addEventListener("click", showNextClue);
    }

    const ctaButton = document.getElementById("cta-start-btn");
    if (ctaButton) {
        ctaButton.addEventListener("click", () => {
            const gameHeader = document.getElementById("play");
            if (gameHeader) {
                gameHeader.scrollIntoView({ behavior: "smooth", block: "start" });
            }

            if (!gameState.gameStarted) {
                window.setTimeout(startGame, 350);
            }
        });
    }

    if (elements.resultModal) {
        elements.resultModal.addEventListener("click", (event) => {
            if (event.target === elements.resultModal) {
                elements.resultModal.classList.remove("show");
            }
        });
    }

    const closeButton = elements.resultModal ? elements.resultModal.querySelector(".close") : null;
    if (closeButton) {
        closeButton.addEventListener("click", () => {
            elements.resultModal.classList.remove("show");
        });
    }
}

function startGame() {
    gameState.gameStarted = true;
    gameState.currentClueIndex = 0;
    gameState.usedClueIndices = [];
    gameState.hintsUsed = 0;
    gameState.selectedZodiac = null;
    gameState.showCombined = Math.random() > 0.5;
    gameState.currentZodiac = zodiacData[Math.floor(Math.random() * zodiacData.length)];

    resetRoundUi();
    showClue();

    if (elements.startBtn) {
        elements.startBtn.style.display = "none";
    }

    if (elements.resetBtn) {
        elements.resetBtn.style.display = "inline-flex";
    }
}

function resetRoundUi() {
    if (elements.hintsContainer) {
        elements.hintsContainer.classList.remove("show");
        elements.hintsContainer.innerHTML = "";
    }

    if (elements.hintBtn) {
        elements.hintBtn.disabled = false;
    }

    if (elements.nextClueBtn) {
        elements.nextClueBtn.style.display = "none";
    }

    document.querySelectorAll(".zodiac-card").forEach((card) => {
        card.classList.remove("selected", "correct", "wrong", "disabled");
    });

    updateScoreDisplay();
}

function getRandomClue() {
    const availableIndices = [];

    for (let index = 0; index < gameState.currentZodiac.clues.length; index += 1) {
        if (!gameState.usedClueIndices.includes(index)) {
            availableIndices.push(index);
        }
    }

    if (availableIndices.length === 0) {
        return null;
    }

    const clueIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    gameState.usedClueIndices.push(clueIndex);
    return gameState.currentZodiac.clues[clueIndex];
}

function showClue() {
    if (!gameState.currentZodiac || !elements.clueDisplay) {
        return;
    }

    if (gameState.showCombined && gameState.currentClueIndex === 0) {
        const combinedClues = [];
        const numberOfClues = Math.floor(Math.random() * 2) + 2;

        for (let index = 0; index < numberOfClues; index += 1) {
            const clue = getRandomClue();
            if (clue) {
                combinedClues.push(clue);
            }
        }

        if (combinedClues.length > 0) {
            let html = "<p><strong>Opening clues:</strong></p>";
            combinedClues.forEach((clue, index) => {
                html += `<p>${index + 1}. ${clue}</p>`;
            });

            elements.clueDisplay.innerHTML = html;
            gameState.currentClueIndex += 1;
            updateNextClueButton();
            return;
        }
    }

    const clue = getRandomClue();

    if (clue) {
        elements.clueDisplay.innerHTML = `
            <p><strong>Clue ${gameState.currentClueIndex + 1}</strong></p>
            <p>${clue}</p>
        `;
        gameState.currentClueIndex += 1;
        updateNextClueButton();
        return;
    }

    elements.clueDisplay.innerHTML = `
        <p><strong>All clues have been shown.</strong></p>
        <p>Select the zodiac animal that best matches the full set of hints.</p>
    `;

    if (elements.nextClueBtn) {
        elements.nextClueBtn.style.display = "none";
    }
}

function updateNextClueButton() {
    if (!elements.nextClueBtn || !gameState.currentZodiac) {
        return;
    }

    const hasUnusedClues = gameState.usedClueIndices.length < gameState.currentZodiac.clues.length;
    elements.nextClueBtn.style.display = hasUnusedClues && !gameState.selectedZodiac ? "inline-flex" : "none";
}

function showNextClue() {
    if (!gameState.gameStarted || gameState.selectedZodiac) {
        return;
    }

    showClue();
}

function showHint() {
    if (!gameState.currentZodiac || !elements.hintsContainer || !elements.hintBtn) {
        return;
    }

    if (gameState.hintsUsed >= gameState.currentZodiac.hints.length) {
        elements.hintBtn.disabled = true;
        return;
    }

    const hintText = gameState.currentZodiac.hints[gameState.hintsUsed];
    const hintElement = document.createElement("p");
    hintElement.textContent = `Hint ${gameState.hintsUsed + 1}: ${hintText}`;

    elements.hintsContainer.appendChild(hintElement);
    elements.hintsContainer.classList.add("show");

    gameState.hintsUsed += 1;
    updateScoreDisplay();

    if (gameState.hintsUsed >= gameState.currentZodiac.hints.length) {
        elements.hintBtn.disabled = true;
    }
}

function selectZodiac(zodiacName, cardElement) {
    if (!gameState.gameStarted || gameState.selectedZodiac) {
        return;
    }

    gameState.selectedZodiac = zodiacName;

    document.querySelectorAll(".zodiac-card").forEach((card) => {
        card.classList.remove("selected");
    });

    cardElement.classList.add("selected");

    window.setTimeout(() => {
        checkAnswer(zodiacName, cardElement);
    }, 220);
}

function checkAnswer(selectedName, cardElement) {
    if (!gameState.currentZodiac) {
        return;
    }

    const isCorrect = selectedName === gameState.currentZodiac.name;

    document.querySelectorAll(".zodiac-card").forEach((card) => {
        card.classList.add("disabled");
    });

    if (isCorrect) {
        cardElement.classList.add("correct");
        gameState.score += 100 - (gameState.hintsUsed * 10);
        if (gameState.hintsUsed === 0) {
            gameState.score += 50;
        }
    } else {
        cardElement.classList.add("wrong");
        const correctCard = document.querySelector(`[data-zodiac="${gameState.currentZodiac.name}"]`);
        if (correctCard) {
            correctCard.classList.add("correct");
        }
    }

    updateScoreDisplay();
    showResult(isCorrect);
}

function showResult(isCorrect) {
    if (!elements.resultContent || !elements.resultModal || !gameState.currentZodiac) {
        return;
    }

    const roundScore = 100 - (gameState.hintsUsed * 10) + (gameState.hintsUsed === 0 ? 50 : 0);
    const answerNote = gameState.currentZodiac.answerNote
        ? `<p><strong>Why this answer fits:</strong> ${gameState.currentZodiac.answerNote}</p>`
        : "";

    elements.resultContent.innerHTML = isCorrect
        ? `
            <div class="result-correct">Correct answer</div>
            <p>The right match is <strong>${gameState.currentZodiac.emoji} ${gameState.currentZodiac.name}</strong>.</p>
            <p>${gameState.currentZodiac.characteristics}</p>
            ${answerNote}
            <p>You earned ${roundScore} points in this round.</p>
            <p>Clues used: ${gameState.usedClueIndices.length} of ${gameState.currentZodiac.clues.length}</p>
            <div class="modal-buttons">
                <button id="next-round-btn" class="btn btn-primary">Next round</button>
                <button id="close-modal-btn" class="btn btn-secondary">Close</button>
            </div>
        `
        : `
            <div class="result-wrong">Not this time</div>
            <p>The correct animal was <strong>${gameState.currentZodiac.emoji} ${gameState.currentZodiac.name}</strong>.</p>
            <p>${gameState.currentZodiac.characteristics}</p>
            ${answerNote}
            <p>Use the next round to test a different set of clues.</p>
            <div class="modal-buttons">
                <button id="next-round-btn" class="btn btn-primary">Next round</button>
                <button id="close-modal-btn" class="btn btn-secondary">Close</button>
            </div>
        `;

    elements.resultModal.classList.add("show");

    const nextRoundButton = document.getElementById("next-round-btn");
    if (nextRoundButton) {
        nextRoundButton.addEventListener("click", () => {
            elements.resultModal.classList.remove("show");
            nextRound();
        });
    }

    const closeModalButton = document.getElementById("close-modal-btn");
    if (closeModalButton) {
        closeModalButton.addEventListener("click", () => {
            elements.resultModal.classList.remove("show");
        });
    }
}

function nextRound() {
    gameState.round += 1;
    gameState.currentClueIndex = 0;
    gameState.usedClueIndices = [];
    gameState.hintsUsed = 0;
    gameState.selectedZodiac = null;
    gameState.showCombined = Math.random() > 0.5;
    gameState.currentZodiac = zodiacData[Math.floor(Math.random() * zodiacData.length)];

    resetRoundUi();
    showClue();
}

function resetGame() {
    gameState = {
        currentZodiac: null,
        currentClueIndex: 0,
        usedClueIndices: [],
        score: 0,
        round: 1,
        hintsUsed: 0,
        gameStarted: false,
        selectedZodiac: null,
        showCombined: false
    };

    if (elements.clueDisplay) {
        elements.clueDisplay.innerHTML = '<p>Click "Start Game" to begin the challenge.</p>';
    }

    if (elements.hintsContainer) {
        elements.hintsContainer.classList.remove("show");
        elements.hintsContainer.innerHTML = "";
    }

    if (elements.hintBtn) {
        elements.hintBtn.disabled = true;
    }

    if (elements.nextClueBtn) {
        elements.nextClueBtn.style.display = "none";
    }

    if (elements.startBtn) {
        elements.startBtn.style.display = "inline-flex";
    }

    if (elements.resetBtn) {
        elements.resetBtn.style.display = "none";
    }

    document.querySelectorAll(".zodiac-card").forEach((card) => {
        card.classList.remove("selected", "correct", "wrong", "disabled");
    });

    updateScoreDisplay();
}

function updateScoreDisplay() {
    if (elements.score) {
        elements.score.textContent = String(gameState.score);
    }

    if (elements.round) {
        elements.round.textContent = String(gameState.round);
    }

    if (elements.hintsUsed) {
        elements.hintsUsed.textContent = String(gameState.hintsUsed);
    }

    saveGameProgress();
}

function initCookieConsent() {
    if (window.ZQSiteConsentManaged) {
        return;
    }

    const cookieConsent = document.getElementById("cookie-consent");
    const acceptButton = document.getElementById("accept-cookies");
    const declineButton = document.getElementById("decline-cookies");

    if (!cookieConsent) {
        return;
    }

    let cookieChoice = null;

    try {
        cookieChoice = localStorage.getItem("cookieConsent");
    } catch (error) {
        console.warn("Cookie preference storage is not available.", error);
        return;
    }

    if (!cookieChoice) {
        window.setTimeout(() => {
            cookieConsent.style.display = "flex";
        }, 900);
    }

    if (acceptButton) {
        acceptButton.addEventListener("click", () => {
            localStorage.setItem("cookieConsent", "accepted");
            cookieConsent.style.display = "none";
        });
    }

    if (declineButton) {
        declineButton.addEventListener("click", () => {
            localStorage.setItem("cookieConsent", "declined");
            cookieConsent.style.display = "none";
        });
    }
}

function saveGameProgress() {
    try {
        const progress = {
            score: gameState.score,
            round: gameState.round,
            lastPlayed: new Date().toISOString()
        };

        localStorage.setItem("zodiacGameProgress", JSON.stringify(progress));
    } catch (error) {
        console.warn("Local storage is not available.", error);
    }
}

function loadGameProgress() {
    try {
        const savedProgress = localStorage.getItem("zodiacGameProgress");

        if (!savedProgress) {
            return;
        }

        const parsedProgress = JSON.parse(savedProgress);

        if (typeof parsedProgress.score === "number") {
            gameState.score = parsedProgress.score;
        }

        if (typeof parsedProgress.round === "number" && parsedProgress.round > 0) {
            gameState.round = parsedProgress.round;
        }

        updateScoreDisplay();
    } catch (error) {
        console.warn("Saved progress could not be read.", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    initGame();
    initCookieConsent();
    loadGameProgress();
});
