/*
You are going to build an app that challenges players to identify a Christmas Movie 
from some emoji 🍿 🎅 🎬. The players will have 3 guesses per movie.

For example, the emoji 🌇 💣 👮 ✈️ ️🔫  represent the film “Die Hard”, 
which everyone knows is the best Christmas movie of all time.

In data.js you have an array of Christmas movies with emoji and text for aria labels.

Your task is to build an app that meets these criteria:

- The app should present the player with a set of emoji selected at random from the array 
  in data.js. 

- The player will input their guess.

- If the player guesses correctly, the app should display a message saying "Correct!". 
  Then, after a pause of 3 seconds, it should randomly select the next set of emoji clues 
  and display them to the player.

- If the player’s guess is incorrect, the app should display a message saying “Incorrect! 
  You have 2 more guesses remaining.”

- If the player fails to guess correctly on the next two attempts, the app should display 
  a message saying, `The film was <Film Name Here>!`. After a pause of 3 seconds, 
  it should randomly select a new set of emoji clues and display them to the player.

- When all films in the array have been used, the player should see a message saying 
  "That's all folks!".

- Each film should only be used once. There should be no repetition. 


Stretch Goals

- Use AI to decide if an answer is correct or incorrect. For example if the correct answer 
  is "The Polar Express" but the player inputs "Polar Express" a straight comparison of the 
  two strings will find that the player's answer was incorrect. AI could assess if there 
  is sufficient similarity between the strings to judge it as correct. 

- Improve the UX by disabling the form/button when the game is over and during the pause 
  between questions.
*/

import { films } from "/data.js";

// Shallow copying the films array to create a new standalone one to use it here
let filmsArray = [...films];

// Some useful elements
const guessInput = document.querySelector(".guess-input");
const messageContainer =
  document.getElementsByClassName("message-container")[0];
const emojiCluesContainer = document.getElementsByClassName(
  "emoji-clues-container"
)[0];
const submitButton = document.querySelector(".submit-btn");

// Empty the input field at page load
guessInput.value = "";
messageContainer.innerHTML = `You have 3 more guesses remaining.`;

// Declaring currentFilm in global scope
let currentFilm;

// Declaring attempts variable to handle wrong guesses
let attempts = 3;

// Render a random film at load
renderFilm();

submitButton.addEventListener("click", (e) => {
  e.preventDefault();
  // Correct guess path
  const userInputGuess = guessInput.value;
  if (userInputGuess.toLowerCase() === currentFilm.title.toLowerCase()) {
    messageContainer.innerHTML = "Correct!";
    filmsArray = filmsArray.filter((film) => film.id !== currentFilm.id);
    loadNextFilm();
  } else {
    if (attempts > 1) {
      messageContainer.innerHTML = `Incorrect! You have ${
        attempts - 1
      } more guesses remaining.`;
      attempts--;
    } else {
      messageContainer.innerHTML = `The film was ${currentFilm.title}!`;
      filmsArray = filmsArray.filter((film) => film.id !== currentFilm.id);
      loadNextFilm();
    }
  }
});

// Function to load new film during the game
function loadNextFilm() {
  attempts = 3;
  if (filmsArray.length !== 0) {
    setTimeout(() => {
      guessInput.value = "";
      messageContainer.innerHTML = `You have 3 more guesses remaining.`;
      renderFilm();
    }, 3000);
  } else {
    messageContainer.innerHTML = "That's all folks!";
  }
}

// Function to render a random film
function renderFilm() {
  // Create a random index from the films array to access random movies
  const randomFilmIndex = Math.floor(Math.random() * filmsArray.length);
  currentFilm = filmsArray[randomFilmIndex];
  emojiCluesContainer.innerHTML = currentFilm.emoji.join(" ");
}
