let words = [
  "door",
  "computer",
  "garden",
  "school",
  "book",
  "hospital",
  "butterfly",
  "orange",
];

let spaceOfWords = document.getElementById("spaceOfWords");
let gameOver = document.getElementById("gameOver");
let youWin = document.getElementById("youWin");
let lettersContainer = document.getElementById("letters");
let counter = document.getElementById("counter");
let repeatIcon = document.getElementById("repeatIcon");
let start = document.getElementById("start");

let gameActive = false;
let randomWord = words[Math.floor(Math.random() * words.length)];
let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

let maxWrongGuesses = 6;
let wrongGuesses = 0;
let guessedLetters = new Set();
let timeLeft = 30;
let timerInterval;

let placeholders = "";
for (let i = 0; i < randomWord.length; i++) {
  placeholders += `<span class="text-place mt-5 fs-1 text-white fw-bold">_</span>`;
}
spaceOfWords.innerHTML = placeholders;

for (let char of alphabet) {
  lettersContainer.innerHTML += `<span class="letter px-2">${char}</span>`;
}

let letters = document.querySelectorAll(".letter");

function updateWordDisplay() {
  let display = "";
  for (let char of randomWord) {
    if (guessedLetters.has(char)) {
      display += `<span class="text-place mt-5 fs-1 text-white fw-bold">${char.toUpperCase()}</span>`;
    } else {
      display += `<span class="text-place mt-5 fs-1 text-white fw-bold">_</span>`;
    }
  }
  spaceOfWords.innerHTML = display;
}

// for (let char of alphabet) {
//   lettersContainer.innerHTML += `
//     <span class="letter text-white py-5 ps-5 w-75 mt-5 fw-bold fs-4">${char}</span>
//   `;
// }




function revealHangmanPart() {
  const parts = [
    "face",
    "back",
    "first-arm",
    "second-arm",
    "first-leg",
    "second-leg",
  ];
  if (wrongGuesses > 0 && wrongGuesses <= parts.length) {
    document.querySelector(`.${parts[wrongGuesses - 1]}`).style.display = "block";
  }
}

function resetHangmanParts() {
  const parts = [
    "face",
    "back",
    "first-arm",
    "second-arm",
    "first-leg",
    "second-leg",
  ];
  for (let part of parts) {
    document.querySelector(`.${part}`).style.display = "none";
  }
}

function checkWin() {
  for (let char of randomWord) {
    if (!guessedLetters.has(char)) {
      return false;
    }
  }
  return true;
}

function endGame(win) {
  clearInterval(timerInterval);
  if (win) {
    youWin.classList.remove("d-none");
    repeatIcon.classList.remove("d-none");
  } else {
    gameOver.classList.remove("d-none");
    repeatIcon.classList.remove("d-none");
  }
  letters.forEach(letter => {
    letter.style.pointerEvents = "none";
    letter.style.opacity = "0.3";
  });
}

letters.forEach(letter => {
  letter.addEventListener("click", function () {
    if (!gameActive) return; 

    let chosenLetter = this.innerText.toLowerCase();

    if (guessedLetters.has(chosenLetter)) {
      return;
    }

    guessedLetters.add(chosenLetter);

    this.style.opacity = "0.3";
    this.style.pointerEvents = "none";

    if (randomWord.includes(chosenLetter)) {
      updateWordDisplay();
      if (checkWin()) {
        endGame(true);
        gameActive = false; // نقفل اللعبة
      }
    } else {
      wrongGuesses++;
      revealHangmanPart();
      if (wrongGuesses >= maxWrongGuesses) {
        endGame(false);
        gameActive = false; // نقفل اللعبة
      }
    }
  });
});

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    counter.innerText = `${Math.floor(timeLeft / 60)}:${(timeLeft % 60).toString().padStart(2, '0')}`;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      endGame(false);
    }
  }, 1000);
}

function restartGame() {

  gameActive = true;
  wrongGuesses = 0;
  guessedLetters = new Set();
  randomWord = words[Math.floor(Math.random() * words.length)];


  placeholders = "";
  for (let i = 0; i < randomWord.length; i++) {
    placeholders += `<span class="text-place mt-5 fs-1 text-white fw-bold">_</span>`;
  }
  spaceOfWords.innerHTML = placeholders;


  letters.forEach(letter => {
    letter.style.opacity = "1";
    letter.style.pointerEvents = "auto";
  });


  gameOver.classList.add("d-none");
  youWin.classList.add("d-none");
  repeatIcon.classList.add("d-none");
  start.classList.add("d-none");
  counter.classList.remove("d-none");


  resetHangmanParts();


  timeLeft = 30;
  counter.innerText = "0:30";
  startTimer();
}


repeatIcon.addEventListener("click", ()=>{
  restartGame();
});


start.addEventListener("click", ()=> {
  gameActive = true; // شغّل اللعبة
  startTimer();
  start.classList.add("d-none");
  counter.classList.remove("d-none");
  counter.innerText = "0:30";
  resetHangmanParts();
});
