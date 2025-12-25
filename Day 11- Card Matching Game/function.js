const emojis = ["🎄", "🎁", "🎅", "☃️"]; // Your set of emojis

/**
 *🎄 Requirements:
 * - This is a classic "Find the Pair" game with a christmas theme.
 * - The player should be able to reveal cards by clicking on them.
 * - When the player reveals one card, it should stay revealed until a second card is revealed.
 * - When the player reveals two cards:
 *   - If they are the same, they should remain revealed for the rest of the game.
 *   - If they are different, they should be flipped back to hidden.
 * - The cards should be shuffled at the start of each game.
 */

/**
 * 🎅 Stretch Goals:
 * - Add a point system where points are awarded for each correctly revealed pair
 *   and deducted for each incorrect pair (you decide the exact points for each action).
 * - Implement a high-score system using the browser's local storage.
 * - Add a "Restart Game" button that appears when the game ends so the user can start over.
 */
const gameBoard = document.getElementById("game-board");

// Creating cards div elements
renderCards();

// Function to Create the cards divs
function renderCards() {
  let cardNodeList = [];
  for (let i = 0; i < emojis.length * 2; i++) {
    const cardDiv = document.createElement("div");
    cardDiv.className = "card";
    cardDiv.innerHTML = "?";
    cardNodeList.push(cardDiv);
  }
  gameBoard.append(...cardNodeList);
}

const cards = document.querySelectorAll(".card");

// Generating random pairs of indexes to print random emojies
const indexesArray = Array.from({ length: emojis.length * 2 }, (_, index) =>
  Math.floor(index / 2)
);

function loadEmojis(cards) {
  // Shuffle the order of elements in the indexesArray
  for (let i = indexesArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexesArray[i], indexesArray[j]] = [indexesArray[j], indexesArray[i]];
  }
  // Set the innerHTML for the cards to the randomly selected emojies
  for (let i = 0; i < indexesArray.length; i++) {
    const emojiSpan = document.createElement("span");
    emojiSpan.className = "emoji-span";
    cards[i].appendChild(emojiSpan);
    cards[i].firstElementChild.innerHTML = emojis[indexesArray[i]];
  }
}

loadEmojis(cards);

// Event delegation on the game board
let revealedCards = []; // Array to hold the indexes of the two cards to compare
gameBoard.addEventListener("click", function (e) {
  const cardsArray = [...cards]; // Create an array from the cards NodeList
  const currentCardIndex = cardsArray.indexOf(e.target);
  if (e.target.matches(".card")) {
    const currentCard = cardsArray[currentCardIndex];
    revealedCards.push(currentCardIndex);
    //
    currentCard.classList.add("revealed");
    currentCard.firstElementChild.style.visibility = "visible";
    //
    if (revealedCards.length > 1) {
      // Meaning that two cards are revealed and ready to compare
      const firstCardSpan = cardsArray[revealedCards[0]].firstElementChild;
      const secondCardSpan = cardsArray[revealedCards[1]].firstElementChild;
      if (firstCardSpan.textContent === secondCardSpan.textContent) {
        revealedCards = [];
      } else {
        revealedCards = [];
        setTimeout(() => {
          firstCardSpan.parentElement.classList.remove("revealed");
          secondCardSpan.parentElement.classList.remove("revealed");
          firstCardSpan.style.visibility = "hidden";
          secondCardSpan.style.visibility = "hidden";
        }, 1000);
      }
    }
  }
});

// Reset button event
const resetButton = document
  .querySelector(".reset-btn")
  .addEventListener("click", () => {
    cards.forEach((card) => {
      card.classList.remove("revealed");
      card.firstElementChild.style.visibility = "hidden";
    });
    loadEmojis(cards);
  });
