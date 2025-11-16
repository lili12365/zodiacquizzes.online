// Chinese Zodiac Data with Rich Question Bank (100+ questions)
const zodiacData = [
    {
        name: 'Rat',
        emoji: '🐭',
        order: 1,
        clues: [
            'I am the first in the Chinese zodiac cycle',
            'I am clever and adaptable to different environments',
            'I have a long tail and prefer to be active at night',
            'People say "as timid as me", but I am actually quite brave',
            'I come first in the Chinese New Year cycle',
            'I am known for my quick thinking and resourcefulness',
            'I can survive in almost any environment',
            'I am associated with wealth and prosperity in Chinese culture',
            'I have sharp teeth and excellent memory',
            'I am the smallest animal in the zodiac but the first in order'
        ],
        hints: [
            'My name has only one syllable',
            'I often appear in cartoons',
            'My natural enemy is the cat',
            'I am good at digging holes',
            'I reproduce very quickly',
            'I am a rodent'
        ],
        characteristics: 'Clever, flexible, adaptable'
    },
    {
        name: 'Ox',
        emoji: '🐂',
        order: 2,
        clues: [
            'I am hardworking and reliable',
            'I am a farmer\'s best helper',
            'I have two horns and a strong body',
            'People use me to describe hardworking individuals',
            'I am the second in the Chinese zodiac cycle',
            'I am known for my patience and determination',
            'I work tirelessly in fields and farms',
            'I am a symbol of strength and diligence',
            'I have a calm and steady personality',
            'I am associated with the Earth element in Chinese astrology'
        ],
        hints: [
            'I eat grass',
            'I am very strong',
            'I help people plow fields',
            'My sound is "moo"',
            'I have four stomachs',
            'I am a ruminant'
        ],
        characteristics: 'Hardworking, steady, persistent'
    },
    {
        name: 'Tiger',
        emoji: '🐅',
        order: 3,
        clues: [
            'I am the king of the forest',
            'I have beautiful stripes on my body',
            'I am brave and powerful',
            'People use me to describe courageous individuals',
            'I am the third in the Chinese zodiac cycle',
            'I am a solitary hunter and very territorial',
            'I am associated with the Wood element',
            'I am considered a protector in Chinese culture',
            'I have excellent night vision',
            'I am one of the largest cats in the world'
        ],
        hints: [
            'I am a large feline',
            'I live in mountains and forests',
            'I have a "王" (king) pattern on my forehead',
            'I am the king of all beasts',
            'I am an apex predator',
            'My stripes are unique like fingerprints'
        ],
        characteristics: 'Brave, majestic, confident'
    },
    {
        name: 'Rabbit',
        emoji: '🐰',
        order: 4,
        clues: [
            'I have long ears',
            'I run fast and am good at jumping',
            'I am gentle and lovable',
            'I accompany Chang\'e on the moon',
            'I am the fourth in the Chinese zodiac cycle',
            'I am known for my fertility and abundance',
            'I have excellent hearing abilities',
            'I am associated with the Moon in Chinese mythology',
            'I am a symbol of longevity and peace',
            'I can run up to 45 miles per hour'
        ],
        hints: [
            'I eat carrots',
            'I have a short tail',
            'I often appear in fairy tales',
            'I am good at digging burrows',
            'I have large hind legs',
            'I am a herbivore'
        ],
        characteristics: 'Gentle, agile, kind'
    },
    {
        name: 'Dragon',
        emoji: '🐉',
        order: 5,
        clues: [
            'I am the only mythical creature in the zodiac',
            'I can control wind and rain, with great powers',
            'I am a symbol of the Chinese nation',
            'I am the fifth in the Chinese zodiac cycle',
            'Emperors often used me as a symbol',
            'I am associated with the Water element',
            'I am believed to bring good luck and fortune',
            'I appear in many Chinese festivals and celebrations',
            'I am the most powerful and auspicious sign',
            'I am often depicted with a pearl, symbolizing wisdom'
        ],
        hints: [
            'I don\'t exist in reality',
            'I can fly in the sky',
            'I symbolize power and good fortune',
            'My image appears on many traditional buildings',
            'I am part of Chinese mythology',
            'I am considered the most powerful zodiac sign'
        ],
        characteristics: 'Majestic, mysterious, powerful'
    },
    {
        name: 'Snake',
        emoji: '🐍',
        order: 6,
        clues: [
            'I have no legs but can move flexibly',
            'I shed my skin every year',
            'I am intelligent and calm, good at thinking',
            'I am the sixth in the Chinese zodiac cycle',
            'Some people fear me, but I am actually quite gentle',
            'I am associated with wisdom and intuition',
            'I am a symbol of transformation and renewal',
            'I can go months without eating',
            'I am linked to the Fire element',
            'I am known for my patience and strategic thinking'
        ],
        hints: [
            'I have a long body',
            'I grow by shedding my skin',
            'Some of my species are venomous',
            'I hibernate in winter',
            'I use my tongue to sense the environment',
            'I am a reptile'
        ],
        characteristics: 'Wise, calm, mysterious'
    },
    {
        name: 'Horse',
        emoji: '🐴',
        order: 7,
        clues: [
            'I run very fast and symbolize speed',
            'I am loyal and reliable, a good companion to humans',
            'I can run freely on the grasslands',
            'I am the seventh in the Chinese zodiac cycle',
            'People use "success comes immediately" to wish good luck',
            'I am associated with freedom and independence',
            'I have been used in warfare and transportation for thousands of years',
            'I am linked to the Fire element',
            'I am a symbol of nobility and elegance',
            'I can sleep both standing and lying down'
        ],
        hints: [
            'I eat grass',
            'I help people with transportation',
            'My sound is "neigh"',
            'I am good at running',
            'I have a single hoof on each leg',
            'I am a herbivore'
        ],
        characteristics: 'Free, unrestrained, loyal'
    },
    {
        name: 'Goat',
        emoji: '🐑',
        order: 8,
        clues: [
            'I am gentle and like to live in groups',
            'I have thick wool',
            'I eat grass and am a herbivore',
            'I am the eighth in the Chinese zodiac cycle',
            'People use me to describe gentle individuals',
            'I am associated with creativity and artistic talent',
            'I am a symbol of peace and harmony',
            'I am linked to the Earth element',
            'I am known for my calm and peaceful nature',
            'My wool has been used for clothing for thousands of years'
        ],
        hints: [
            'My wool can be used to make clothes',
            'My sound is "baa"',
            'I live on grasslands',
            'I often move in groups',
            'I have horns (in some breeds)',
            'I am a ruminant'
        ],
        characteristics: 'Gentle, kind, sociable'
    },
    {
        name: 'Monkey',
        emoji: '🐵',
        order: 9,
        clues: [
            'I am clever and good at imitating',
            'I can jump flexibly in trees',
            'I am active and full of curiosity',
            'I am the ninth in the Chinese zodiac cycle',
            'People use "monkey smart" to describe clever people',
            'I am associated with intelligence and innovation',
            'I am linked to the Metal element',
            'I am known for my playful and mischievous nature',
            'I have excellent problem-solving abilities',
            'I am featured prominently in the classic novel "Journey to the West"'
        ],
        hints: [
            'I eat fruits',
            'I live in trees',
            'I am good at climbing',
            'I often appear in Journey to the West',
            'I have opposable thumbs',
            'I am a primate'
        ],
        characteristics: 'Clever, lively, witty'
    },
    {
        name: 'Rooster',
        emoji: '🐓',
        order: 10,
        clues: [
            'I crow every morning at dawn',
            'I have beautiful feathers',
            'I lay eggs and provide food for humans',
            'I am the tenth in the Chinese zodiac cycle',
            'People use "golden rooster announces dawn" to describe me',
            'I am associated with punctuality and reliability',
            'I am linked to the Metal element',
            'I am a symbol of confidence and flamboyance',
            'I have excellent time-keeping abilities',
            'I am known for my colorful and elaborate plumage'
        ],
        hints: [
            'I can fly but not very high',
            'My sound is "cock-a-doodle-doo"',
            'I have a comb',
            'I help people tell time',
            'I am a bird',
            'I have spurs on my legs'
        ],
        characteristics: 'Punctual, hardworking, confident'
    },
    {
        name: 'Dog',
        emoji: '🐶',
        order: 11,
        clues: [
            'I am humanity\'s most loyal friend',
            'I have a keen sense of smell and can help people',
            'I am loyal and reliable, protecting my owner',
            'I am the eleventh in the Chinese zodiac cycle',
            'People say "dogs are man\'s best friend"',
            'I am associated with loyalty and faithfulness',
            'I am linked to the Earth element',
            'I have been domesticated for over 15,000 years',
            'I am known for my protective instincts',
            'I can understand human emotions and gestures'
        ],
        hints: [
            'I help people guard their homes',
            'I have a very keen sense of smell',
            'I come in many breeds',
            'I wag my tail to show friendliness',
            'I am a carnivore',
            'I was the first animal to be domesticated'
        ],
        characteristics: 'Loyal, friendly, brave'
    },
    {
        name: 'Pig',
        emoji: '🐷',
        order: 12,
        clues: [
            'I am the last in the Chinese zodiac cycle',
            'I am honest and easily satisfied',
            'I symbolize wealth and good fortune',
            'I am the twelfth in the Chinese zodiac cycle',
            'People use me to describe honest individuals',
            'I am associated with generosity and abundance',
            'I am linked to the Water element',
            'I am considered a symbol of prosperity in Chinese culture',
            'I am known for my intelligence (contrary to popular belief)',
            'I complete the 12-year cycle of the Chinese zodiac'
        ],
        hints: [
            'I eat a lot',
            'I sleep often',
            'I symbolize good fortune',
            'I have a big nose',
            'I am an omnivore',
            'I am very clean animals despite the stereotype'
        ],
        characteristics: 'Honest, optimistic, prosperous'
    }
];

// Question Types for Combination Questions
const questionTypes = {
    order: 'Order in Zodiac',
    physical: 'Physical Characteristics',
    personality: 'Personality Traits',
    cultural: 'Cultural Significance',
    element: 'Element Association',
    mythology: 'Mythology & Legends',
    behavior: 'Behavior & Habits',
    symbolism: 'Symbolism & Meaning'
};

// Game State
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

// DOM Elements
const elements = {
    score: document.getElementById('score'),
    round: document.getElementById('round'),
    hintsUsed: document.getElementById('hints-used'),
    clueDisplay: document.getElementById('clue-display'),
    zodiacOptions: document.getElementById('zodiac-options'),
    startBtn: document.getElementById('start-btn'),
    resetBtn: document.getElementById('reset-btn'),
    hintBtn: document.getElementById('hint-btn'),
    nextClueBtn: document.getElementById('next-clue-btn'),
    hintsContainer: document.getElementById('hints-container'),
    resultModal: document.getElementById('result-modal'),
    resultContent: document.getElementById('result-content'),
    zodiacKnowledge: document.getElementById('zodiac-knowledge')
};

// Initialize Game
function initGame() {
    generateZodiacOptions();
    generateKnowledgeCards();
    generateDetailedZodiacCards();
    setupEventListeners();
}

// Generate Zodiac Options
function generateZodiacOptions() {
    elements.zodiacOptions.innerHTML = '';
    zodiacData.forEach(zodiac => {
        const card = document.createElement('div');
        card.className = 'zodiac-card';
        card.dataset.zodiac = zodiac.name;
        card.innerHTML = `
            <span class="zodiac-emoji">${zodiac.emoji}</span>
            <span class="zodiac-name">${zodiac.name}</span>
        `;
        card.addEventListener('click', () => selectZodiac(zodiac.name, card));
        elements.zodiacOptions.appendChild(card);
    });
}

// Generate Knowledge Cards
function generateKnowledgeCards() {
    elements.zodiacKnowledge.innerHTML = '';
    zodiacData.forEach(zodiac => {
        const card = document.createElement('div');
        card.className = 'knowledge-card';
        card.innerHTML = `
            <div class="knowledge-emoji">${zodiac.emoji}</div>
            <div class="knowledge-name">${zodiac.name}</div>
            <div class="knowledge-year">${zodiac.order}${getOrdinalSuffix(zodiac.order)}</div>
        `;
        elements.zodiacKnowledge.appendChild(card);
    });
}

// Get Ordinal Suffix
function getOrdinalSuffix(num) {
    const j = num % 10;
    const k = num % 100;
    if (j === 1 && k !== 11) return 'st';
    if (j === 2 && k !== 12) return 'nd';
    if (j === 3 && k !== 13) return 'rd';
    return 'th';
}

// Generate Detailed Zodiac Cards
function generateDetailedZodiacCards() {
    const detailedGrid = document.getElementById('detailed-zodiac-grid');
    if (!detailedGrid) return;
    
    detailedGrid.innerHTML = '';
    zodiacData.forEach(zodiac => {
        const card = document.createElement('div');
        card.className = 'detailed-zodiac-card';
        card.innerHTML = `
            <span class="detailed-zodiac-emoji">${zodiac.emoji}</span>
            <div class="detailed-zodiac-name">${zodiac.name}</div>
            <div class="detailed-zodiac-order">${zodiac.order}${getOrdinalSuffix(zodiac.order)} in the Zodiac Cycle</div>
            <div class="detailed-zodiac-char">${zodiac.characteristics}</div>
        `;
        detailedGrid.appendChild(card);
    });
}

// Setup Event Listeners
function setupEventListeners() {
    elements.startBtn.addEventListener('click', startGame);
    elements.resetBtn.addEventListener('click', resetGame);
    elements.hintBtn.addEventListener('click', showHint);
    if (elements.nextClueBtn) {
        elements.nextClueBtn.addEventListener('click', showNextClue);
    }
    
    // CTA Button - Scroll to game and start
    const ctaBtn = document.getElementById('cta-start-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            const gameSection = document.querySelector('.container header');
            if (gameSection) {
                gameSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                setTimeout(() => {
                    if (!gameState.gameStarted) {
                        startGame();
                    }
                }, 500);
            }
        });
    }
    
    // Close Modal
    const closeBtn = elements.resultModal.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            elements.resultModal.classList.remove('show');
        });
    }
    
    elements.resultModal.addEventListener('click', (e) => {
        if (e.target === elements.resultModal) {
            elements.resultModal.classList.remove('show');
        }
    });
}

// Start Game
function startGame() {
    gameState.gameStarted = true;
    gameState.currentClueIndex = 0;
    gameState.usedClueIndices = [];
    gameState.hintsUsed = 0;
    gameState.selectedZodiac = null;
    gameState.showCombined = Math.random() > 0.5; // 50% chance for combined clues
    
    // Randomly select a zodiac
    const randomIndex = Math.floor(Math.random() * zodiacData.length);
    gameState.currentZodiac = zodiacData[randomIndex];
    
    // Reset UI
    elements.hintsContainer.classList.remove('show');
    elements.hintsContainer.innerHTML = '';
    elements.hintBtn.disabled = false;
    if (elements.nextClueBtn) {
        elements.nextClueBtn.style.display = 'none';
    }
    updateScoreDisplay();
    
    // Show first clue(s)
    showClue();
    
    // Reset all cards
    document.querySelectorAll('.zodiac-card').forEach(card => {
        card.classList.remove('selected', 'correct', 'wrong', 'disabled');
    });
    
    // Toggle buttons
    elements.startBtn.style.display = 'none';
    elements.resetBtn.style.display = 'inline-block';
}

// Get Random Unused Clue
function getRandomClue() {
    const zodiac = gameState.currentZodiac;
    const availableIndices = [];
    
    for (let i = 0; i < zodiac.clues.length; i++) {
        if (!gameState.usedClueIndices.includes(i)) {
            availableIndices.push(i);
        }
    }
    
    if (availableIndices.length === 0) {
        return null; // All clues used
    }
    
    const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    gameState.usedClueIndices.push(randomIndex);
    return zodiac.clues[randomIndex];
}

// Show Clue (with support for combined clues)
function showClue() {
    const zodiac = gameState.currentZodiac;
    
    // Check if we should show combined clues
    if (gameState.showCombined && gameState.currentClueIndex === 0) {
        // Show 2-3 clues at once for combined type
        const numClues = Math.floor(Math.random() * 2) + 2; // 2 or 3 clues
        const combinedClues = [];
        
        for (let i = 0; i < numClues && gameState.usedClueIndices.length < zodiac.clues.length; i++) {
            const clue = getRandomClue();
            if (clue) combinedClues.push(clue);
        }
        
        if (combinedClues.length > 0) {
            let html = '<p><strong>Combined Clues:</strong></p>';
            combinedClues.forEach((clue, index) => {
                html += `<p><strong>•</strong> ${clue}</p>`;
            });
            elements.clueDisplay.innerHTML = html;
            gameState.currentClueIndex++;
            updateNextClueButton();
            return;
        }
    }
    
    // Show single clue
    const clue = getRandomClue();
    if (clue) {
        elements.clueDisplay.innerHTML = `
            <p><strong>Clue ${gameState.currentClueIndex + 1}:</strong></p>
            <p>${clue}</p>
        `;
        gameState.currentClueIndex++;
        updateNextClueButton();
    } else {
        elements.clueDisplay.innerHTML = `
            <p><strong>All clues have been displayed!</strong></p>
            <p>Please select the correct zodiac based on all the clues above.</p>
        `;
        if (elements.nextClueBtn) {
            elements.nextClueBtn.style.display = 'none';
        }
    }
}

// Update Next Clue Button Visibility
function updateNextClueButton() {
    if (!elements.nextClueBtn) return;
    
    const zodiac = gameState.currentZodiac;
    if (zodiac && gameState.usedClueIndices.length < zodiac.clues.length && !gameState.selectedZodiac) {
        elements.nextClueBtn.style.display = 'inline-block';
    } else {
        elements.nextClueBtn.style.display = 'none';
    }
}

// Show Next Clue Button Handler
function showNextClue() {
    if (!gameState.gameStarted || gameState.selectedZodiac) return;
    
    const zodiac = gameState.currentZodiac;
    if (gameState.usedClueIndices.length < zodiac.clues.length) {
        showClue();
    }
}

// Show Hint
function showHint() {
    const zodiac = gameState.currentZodiac;
    if (gameState.hintsUsed < zodiac.hints.length) {
        const hint = zodiac.hints[gameState.hintsUsed];
        const hintElement = document.createElement('p');
        hintElement.textContent = `💡 Hint ${gameState.hintsUsed + 1}: ${hint}`;
        elements.hintsContainer.appendChild(hintElement);
        elements.hintsContainer.classList.add('show');
        gameState.hintsUsed++;
        updateScoreDisplay();
        
        // Disable button if all hints are used
        if (gameState.hintsUsed >= zodiac.hints.length) {
            elements.hintBtn.disabled = true;
        }
    }
}

// Select Zodiac
function selectZodiac(zodiacName, cardElement) {
    if (!gameState.gameStarted) return;
    if (gameState.selectedZodiac) return; // Already selected
    
    gameState.selectedZodiac = zodiacName;
    
    // Remove all selected states
    document.querySelectorAll('.zodiac-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selected state
    cardElement.classList.add('selected');
    
    // Check answer
    setTimeout(() => {
        checkAnswer(zodiacName, cardElement);
    }, 300);
}

// Check Answer
function checkAnswer(selectedName, cardElement) {
    const isCorrect = selectedName === gameState.currentZodiac.name;
    
    // Disable all cards
    document.querySelectorAll('.zodiac-card').forEach(card => {
        card.classList.add('disabled');
    });
    
    if (isCorrect) {
        // Correct answer
        cardElement.classList.add('correct');
        gameState.score += 100 - (gameState.hintsUsed * 10);
        if (gameState.hintsUsed === 0) {
            gameState.score += 50; // No hint bonus
        }
        showResult(true);
    } else {
        // Wrong answer
        cardElement.classList.add('wrong');
        
        // Highlight correct answer
        const correctCard = document.querySelector(`[data-zodiac="${gameState.currentZodiac.name}"]`);
        if (correctCard) {
            correctCard.classList.add('correct');
        }
        
        showResult(false);
    }
    
    updateScoreDisplay();
}

// Show Result
function showResult(isCorrect) {
    const zodiac = gameState.currentZodiac;
    let content = '';
    
    if (isCorrect) {
        content = `
            <div class="result-correct">🎉 Congratulations! You're correct!</div>
            <p>The correct answer is: <strong>${zodiac.emoji} ${zodiac.name}</strong></p>
            <p>${zodiac.characteristics}</p>
            <p>Score: +${100 - (gameState.hintsUsed * 10) + (gameState.hintsUsed === 0 ? 50 : 0)}</p>
            <p>Clues used: ${gameState.usedClueIndices.length} out of ${zodiac.clues.length}</p>
            <div class="modal-buttons" style="margin-top: 20px; display: flex; gap: 10px; justify-content: center;">
                <button id="next-round-btn" class="btn btn-primary">🎮 Next Round</button>
                <button id="close-modal-btn" class="btn btn-secondary">Close</button>
            </div>
        `;
    } else {
        content = `
            <div class="result-wrong">❌ Wrong Answer</div>
            <p>The correct answer is: <strong>${zodiac.emoji} ${zodiac.name}</strong></p>
            <p>${zodiac.characteristics}</p>
            <p>Keep trying!</p>
            <div class="modal-buttons" style="margin-top: 20px; display: flex; gap: 10px; justify-content: center;">
                <button id="next-round-btn" class="btn btn-primary">🎮 Next Round</button>
                <button id="close-modal-btn" class="btn btn-secondary">Close</button>
            </div>
        `;
    }
    
    elements.resultContent.innerHTML = content;
    elements.resultModal.classList.add('show');
    
    // Add event listeners for new buttons
    const nextRoundBtn = document.getElementById('next-round-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    
    if (nextRoundBtn) {
        nextRoundBtn.addEventListener('click', () => {
            elements.resultModal.classList.remove('show');
            nextRound();
        });
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            elements.resultModal.classList.remove('show');
        });
    }
}

// Next Round - Start a new game round
function nextRound() {
    gameState.round++;
    gameState.currentClueIndex = 0;
    gameState.usedClueIndices = [];
    gameState.hintsUsed = 0;
    gameState.selectedZodiac = null;
    gameState.showCombined = Math.random() > 0.5; // 50% chance for combined clues
    
    // Randomly select a new zodiac
    const randomIndex = Math.floor(Math.random() * zodiacData.length);
    gameState.currentZodiac = zodiacData[randomIndex];
    
    // Reset UI
    elements.hintsContainer.classList.remove('show');
    elements.hintsContainer.innerHTML = '';
    elements.hintBtn.disabled = false;
    if (elements.nextClueBtn) {
        elements.nextClueBtn.style.display = 'none';
    }
    updateScoreDisplay();
    
    // Show first clue(s)
    showClue();
    
    // Reset all cards
    document.querySelectorAll('.zodiac-card').forEach(card => {
        card.classList.remove('selected', 'correct', 'wrong', 'disabled');
    });
}

// Reset Game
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
    
    elements.clueDisplay.innerHTML = '<p>Click "Start Game" to begin the challenge!</p>';
    elements.hintsContainer.classList.remove('show');
    elements.hintsContainer.innerHTML = '';
    elements.hintBtn.disabled = true;
    if (elements.nextClueBtn) {
        elements.nextClueBtn.style.display = 'none';
    }
    elements.startBtn.style.display = 'inline-block';
    elements.resetBtn.style.display = 'none';
    
    document.querySelectorAll('.zodiac-card').forEach(card => {
        card.classList.remove('selected', 'correct', 'wrong', 'disabled');
    });
    
    updateScoreDisplay();
}

// Update Score Display
function updateScoreDisplay() {
    elements.score.textContent = gameState.score;
    elements.round.textContent = gameState.round;
    elements.hintsUsed.textContent = gameState.hintsUsed;
}

// Cookie Consent Management
function initCookieConsent() {
    const cookieConsent = document.getElementById('cookie-consent');
    const acceptBtn = document.getElementById('accept-cookies');
    const declineBtn = document.getElementById('decline-cookies');
    
    // Check if user has already made a choice
    const cookieChoice = localStorage.getItem('cookieConsent');
    
    if (!cookieChoice) {
        // Show banner if no choice has been made
        setTimeout(() => {
            cookieConsent.style.display = 'flex';
        }, 1000);
    }
    
    if (acceptBtn) {
        acceptBtn.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'accepted');
            cookieConsent.style.display = 'none';
            // Initialize analytics or other cookie-dependent features here
        });
    }
    
    if (declineBtn) {
        declineBtn.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'declined');
            cookieConsent.style.display = 'none';
        });
    }
}

// Local Storage for Game Progress
function saveGameProgress() {
    try {
        const progress = {
            score: gameState.score,
            round: gameState.round,
            lastPlayed: new Date().toISOString()
        };
        localStorage.setItem('zodiacGameProgress', JSON.stringify(progress));
    } catch (e) {
        console.log('Local storage not available');
    }
}

function loadGameProgress() {
    try {
        const saved = localStorage.getItem('zodiacGameProgress');
        if (saved) {
            const progress = JSON.parse(saved);
            // Optionally restore progress (commented out to start fresh each time)
            // gameState.score = progress.score || 0;
            // gameState.round = progress.round || 1;
        }
    } catch (e) {
        console.log('Could not load game progress');
    }
}

// Update score display to also save progress
const originalUpdateScoreDisplay = updateScoreDisplay;
updateScoreDisplay = function() {
    originalUpdateScoreDisplay();
    saveGameProgress();
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    initGame();
    initCookieConsent();
    loadGameProgress();
});
