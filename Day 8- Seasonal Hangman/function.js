// The keyboard has been rendered for you
import { renderKeyboard } from "/keyboard.js";
document.getElementById("keyboard-container");
/*
Challenge  
1. Your challenge is to build a Christmas take on the classic game "Hangman" 
    where a player attempts to guess a word by selecting letters to save a snowman 
    from melting.
- The snowman is made up of 6 parts: hat, arm, nose, scarf, head, and body. 
    These are separate images and have been positioned with CSS.
- At the start of the game, a player can see a number of dashes, with a dash 
    for each letter of the word. So if the word was TREE the player would see - - - -
- The player selects a letter. 
- If that letter is in the word, that letter replaces the dash in the corresponding
    position. For the word "TREE", if the player has selected the letter E, 
    they will see --EE.
- If the selected letter does not appear in the word, one part of the snowman gets removed.
- If the player guesses the entire word, they win! 
    - any removed parts of the snowman are reinstated.
    - the snowman gets sunglasses
    - the message "You Win!" is displayed in the "guess-container" div.
-If the player guesses wrong 6 times: 
    - only a puddle remains.
    - the message "You Lose!" is displayed in the "guess-container" div.
    
*** Stretch Goals *** 

- Disable the letter button once a letter has been used.
- Add a "New Game" button that appears at the end of a game and resets the app. 
    (You will need to create an array of words to guess)
*/

// Some useful elements
const guessContainer = document.getElementById("guess-container");
const snowmanParts = document.getElementsByClassName("snowman-part");
const snowmanSunglasses = document.querySelector(".sunglasses");
const keyboardContainer = document.getElementById("keyboard-container");
const restartGameButton = document.querySelector(".start-game");

let words = ["gift", "snow", "flow", "glow"];
let nextRoundWords = [...words];
let guesses = 6;
let currentWord, currentWordDashes;

// Reset function
function restartGame() {
  words = [...nextRoundWords];
  guesses = 6;
  [...snowmanParts].forEach((part) => (part.style.visibility = "visible"));
  guessContainer.innerHTML = "";
  snowmanSunglasses.style.visibility = "hidden";
  initializeGame();
  setTimeout(() => {
    restartGameButton.style.display = "none";
  }, 1500);
}

// Function to initialize the game
function initializeGame() {
  snowmanSunglasses.style.visibility = "hidden";
  if (words.length === 0) {
    guessContainer.innerHTML = "Game Ended!<br> No more words!";
    restartGameButton.style.display = "block";
    return;
  }
  // Set up a random word
  const randomWordIndex = Math.floor(Math.random() * words.length);
  currentWord = words[randomWordIndex];
  guesses = 6; // Reset
  currentWordDashes = Array.from("-".repeat(currentWord.length));
  guessContainer.innerHTML = currentWordDashes.join("");
  [...snowmanParts].forEach((part) => (part.style.visibility = "visible"));
  console.log(`Current word: ${currentWord}`);
}

// Function to handle a correct guess
function processCorrectGuess(letter) {
  [...currentWord].forEach((char, index) => {
    if (char === letter) {
      currentWordDashes[index] = letter;
    }
  });

  guessContainer.innerHTML = currentWordDashes.join("");

  if (!currentWordDashes.includes("-")) {
    setTimeout(() => {
      words = words.filter((word) => word !== currentWord);
      console.log("Remaining words:", words);
      snowmanSunglasses.style.visibility = "visible";
      guessContainer.innerHTML = "You Won!";
      setTimeout(initializeGame, 2000);
    }, 500);
  }
}

// Function to handle an incorrect guess
function processIncorrectGuess() {
  guesses--;
  [...snowmanParts][guesses].style.visibility = "hidden";

  if (guesses === 0) {
    guessContainer.innerHTML = `
        You Lose! <span class="reveal-word">The word was ${currentWord}!</span>
    `;
    words = words.filter((word) => word !== currentWord);
    console.log("Remaining words:", words);
    setTimeout(initializeGame, 2500);
  }
}

// Attach event listener to keyboard
keyboardContainer.addEventListener("click", (e) => {
  const pressedLetter = e.target;
  if (!pressedLetter.matches(".letter") || words.length === 0) return;
  const letterText = pressedLetter.innerHTML;
  if ([...currentWord].includes(letterText)) {
    processCorrectGuess(letterText);
  } else {
    processIncorrectGuess();
  }
});

restartGameButton.addEventListener("click", restartGame);

// Start the game
initializeGame();

renderKeyboard();
