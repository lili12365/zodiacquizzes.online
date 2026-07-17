const ADSENSE_CLIENT = "ca-pub-3376278485410551";
const CONSENT_KEY = "cookieConsent";
const ADSENSE_SCRIPT_ID = "adsense-loader";
window.ZQSiteConsentManaged = true;
const LUNAR_NEW_YEAR_DATES = {
    2011: "2011-02-03",
    2012: "2012-01-23",
    2013: "2013-02-10",
    2014: "2014-01-31",
    2015: "2015-02-19",
    2016: "2016-02-08",
    2017: "2017-01-28",
    2018: "2018-02-16",
    2019: "2019-02-05",
    2020: "2020-01-25",
    2021: "2021-02-12",
    2022: "2022-02-01",
    2023: "2023-01-22",
    2024: "2024-02-10",
    2025: "2025-01-29",
    2026: "2026-02-17",
    2027: "2027-02-06",
    2028: "2028-01-26",
    2029: "2029-02-13",
    2030: "2030-02-03",
    2031: "2031-01-23",
    2032: "2032-02-11",
    2033: "2033-01-31",
    2034: "2034-02-19",
    2035: "2035-02-08",
    2036: "2036-01-28",
    2037: "2037-02-15",
    2038: "2038-02-04",
    2039: "2039-01-24",
    2040: "2040-02-12",
    2041: "2041-02-01",
    2042: "2042-01-22",
    2043: "2043-02-10"
};
const ZODIAC_CYCLE = [
    "Rat",
    "Ox",
    "Tiger",
    "Rabbit",
    "Dragon",
    "Snake",
    "Horse",
    "Goat",
    "Monkey",
    "Rooster",
    "Dog",
    "Pig"
];
const PRACTICE_PROMPTS = [
    {
        question: "Which animal comes after Dragon in the zodiac order?",
        answer: "Snake comes after Dragon."
    },
    {
        question: "Which animal comes before Rabbit?",
        answer: "Tiger comes before Rabbit."
    },
    {
        question: "Which zodiac animal is 10th in the cycle?",
        answer: "Rooster is 10th in the cycle."
    },
    {
        question: "Which zodiac animal is first in the cycle?",
        answer: "Rat is first in the cycle."
    },
    {
        question: "If 2026 is Horse, what animal follows in 2027?",
        answer: "Goat follows Horse, so 2027 is Goat."
    },
    {
        question: "Which animal ends the 12-sign order?",
        answer: "Pig is the last animal in the cycle."
    }
];

function getStoredConsent() {
    try {
        return localStorage.getItem(CONSENT_KEY);
    } catch (error) {
        console.warn("Consent storage is not available.", error);
        return null;
    }
}

function storeConsent(choice) {
    try {
        localStorage.setItem(CONSENT_KEY, choice);
    } catch (error) {
        console.warn("Consent storage is not available.", error);
    }
}

function removeStoredConsent() {
    try {
        localStorage.removeItem(CONSENT_KEY);
    } catch (error) {
        console.warn("Consent storage is not available.", error);
    }
}

function loadAdSenseScript() {
    if (document.getElementById(ADSENSE_SCRIPT_ID)) {
        return;
    }

    const script = document.createElement("script");
    script.id = ADSENSE_SCRIPT_ID;
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);
}

function removeAdSenseScript() {
    const script = document.getElementById(ADSENSE_SCRIPT_ID);

    if (script) {
        script.remove();
    }
}

function setConsentStatusMessage(message, status) {
    const statusNode = document.getElementById("consent-status");
    if (!statusNode) {
        return;
    }

    statusNode.className = "consent-status";
    if (status) {
        statusNode.classList.add(status);
    }
    statusNode.innerHTML = `<p>${message}</p>`;
}

function applyConsent(choice) {
    const banner = document.getElementById("cookie-consent");
    storeConsent(choice);

    if (choice === "accepted") {
        loadAdSenseScript();
        setConsentStatusMessage(
            "Ads are allowed on this browser. Google AdSense scripts can load on supported pages until you change this choice.",
            "is-accepted"
        );
    } else if (choice === "declined") {
        removeAdSenseScript();
        setConsentStatusMessage(
            "You chose to continue without ads. Future page loads from this browser will not load AdSense unless you allow it again. If ads were already loaded on the current page, refresh once to fully apply the new choice.",
            "is-declined"
        );
    }

    if (banner) {
        banner.style.display = "none";
    }
}

function initCookieConsent() {
    const banner = document.getElementById("cookie-consent");
    const acceptButton = document.getElementById("accept-cookies");
    const declineButton = document.getElementById("decline-cookies");

    if (!banner) {
        return;
    }

    const savedChoice = getStoredConsent();

    if (savedChoice === "accepted") {
        loadAdSenseScript();
    } else if (!savedChoice) {
        window.setTimeout(() => {
            banner.style.display = "flex";
        }, 900);
    }

    if (acceptButton) {
        acceptButton.addEventListener("click", () => applyConsent("accepted"));
    }

    if (declineButton) {
        declineButton.addEventListener("click", () => applyConsent("declined"));
    }
}

function initConsentManager() {
    const allowButton = document.querySelector("[data-consent-choice=\"accepted\"]");
    const declineButton = document.querySelector("[data-consent-choice=\"declined\"]");
    const resetButton = document.querySelector("[data-consent-reset]");

    if (!allowButton && !declineButton && !resetButton) {
        return;
    }

    const savedChoice = getStoredConsent();

    if (savedChoice === "accepted") {
        setConsentStatusMessage(
            "Current setting: ads allowed on this browser. You can change this below at any time.",
            "is-accepted"
        );
    } else if (savedChoice === "declined") {
        setConsentStatusMessage(
            "Current setting: continue without ads. You can allow ads later if you change your mind.",
            "is-declined"
        );
    } else {
        setConsentStatusMessage("No ad choice is saved yet for this browser.", "");
    }

    if (allowButton) {
        allowButton.addEventListener("click", () => applyConsent("accepted"));
    }

    if (declineButton) {
        declineButton.addEventListener("click", () => applyConsent("declined"));
    }

    if (resetButton) {
        resetButton.addEventListener("click", () => {
            const banner = document.getElementById("cookie-consent");
            removeStoredConsent();
            setConsentStatusMessage("Saved ad choice cleared. The banner will appear again so you can choose fresh settings.", "");
            if (banner) {
                banner.style.display = "flex";
            }
        });
    }
}

function getZodiacAnimalForYear(year) {
    const baseYear = 2008;
    const cycleIndex = ((year - baseYear) % 12 + 12) % 12;
    return ZODIAC_CYCLE[cycleIndex];
}

function formatDateString(dateString) {
    const date = new Date(`${dateString}T00:00:00`);
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function getDaysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
}

function populateSelect(select, values, formatter = (value) => value) {
    select.innerHTML = "";
    values.forEach((value) => {
        const option = document.createElement("option");
        option.value = String(value);
        option.textContent = formatter(value);
        select.appendChild(option);
    });
}

function updateDayOptions(yearSelect, monthSelect, daySelect) {
    const year = Number(yearSelect.value);
    const month = Number(monthSelect.value);
    const dayCount = getDaysInMonth(year, month);
    const currentDay = Number(daySelect.value) || 1;
    const days = [];

    for (let day = 1; day <= dayCount; day += 1) {
        days.push(day);
    }

    populateSelect(daySelect, days, (day) => String(day));
    daySelect.value = String(Math.min(currentDay, dayCount));
}

function initBirthdayChecker() {
    const yearSelect = document.getElementById("birthday-year");
    const monthSelect = document.getElementById("birthday-month");
    const daySelect = document.getElementById("birthday-day");
    const submitButton = document.getElementById("birthday-check-btn");
    const output = document.getElementById("birthday-check-result");

    if (!yearSelect || !monthSelect || !daySelect || !submitButton || !output) {
        return;
    }

    const years = Object.keys(LUNAR_NEW_YEAR_DATES)
        .map(Number)
        .sort((left, right) => right - left);
    const months = Array.from({ length: 12 }, (_, index) => index + 1);

    populateSelect(yearSelect, years, (year) => String(year));
    populateSelect(monthSelect, months, (month) => String(month));
    updateDayOptions(yearSelect, monthSelect, daySelect);

    yearSelect.value = "2026";
    monthSelect.value = "2";
    updateDayOptions(yearSelect, monthSelect, daySelect);
    daySelect.value = "17";

    const renderResult = () => {
        const year = Number(yearSelect.value);
        const month = Number(monthSelect.value);
        const day = Number(daySelect.value);
        const dateString = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        const lunarNewYear = LUNAR_NEW_YEAR_DATES[year];

        output.className = "tool-result";

        if (!lunarNewYear) {
            output.innerHTML = "<p><strong>Unsupported year.</strong> This checker currently covers birthdays from 2011 through 2043.</p>";
            output.classList.add("is-declined");
            return;
        }

        const zodiacYear = dateString < lunarNewYear ? year - 1 : year;
        const zodiacAnimal = getZodiacAnimalForYear(zodiacYear);
        const comparisonText = dateString < lunarNewYear
            ? `Because ${formatDateString(dateString)} falls before Lunar New Year on ${formatDateString(lunarNewYear)}, the zodiac year is treated as ${zodiacYear}.`
            : `Because ${formatDateString(dateString)} falls on or after Lunar New Year on ${formatDateString(lunarNewYear)}, the zodiac year is treated as ${zodiacYear}.`;

        output.innerHTML = `
            <p><strong>Result:</strong> ${zodiacAnimal}</p>
            <p>${comparisonText}</p>
            <p>For quick context, Lunar New Year in ${year} fell on ${formatDateString(lunarNewYear)}.</p>
        `;
        output.classList.add("is-accepted");
    };

    yearSelect.addEventListener("change", () => updateDayOptions(yearSelect, monthSelect, daySelect));
    monthSelect.addEventListener("change", () => updateDayOptions(yearSelect, monthSelect, daySelect));
    submitButton.addEventListener("click", renderResult);

    renderResult();
}

function initPracticeTool() {
    const questionNode = document.getElementById("practice-question");
    const answerNode = document.getElementById("practice-answer");
    const nextButton = document.getElementById("practice-next-btn");
    const revealButton = document.getElementById("practice-reveal-btn");

    if (!questionNode || !answerNode || !nextButton || !revealButton) {
        return;
    }

    let promptIndex = 0;

    const renderPrompt = () => {
        const prompt = PRACTICE_PROMPTS[promptIndex];
        questionNode.textContent = prompt.question;
        answerNode.innerHTML = "";
        answerNode.hidden = true;
    };

    nextButton.addEventListener("click", () => {
        promptIndex = (promptIndex + 1) % PRACTICE_PROMPTS.length;
        renderPrompt();
    });

    revealButton.addEventListener("click", () => {
        const prompt = PRACTICE_PROMPTS[promptIndex];
        answerNode.innerHTML = `<p><strong>Answer:</strong> ${prompt.answer}</p>`;
        answerNode.hidden = false;
    });

    renderPrompt();
}

document.addEventListener("DOMContentLoaded", () => {
    initCookieConsent();
    initConsentManager();
    initBirthdayChecker();
    initPracticeTool();
});
