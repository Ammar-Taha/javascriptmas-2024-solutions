import { addresses } from "./addresses.js";
/*
Writing out labels by hand is a real pain. Luckily, you are so organised that you 
have all of your contacts saved in an array.

But not all of your contacts are on your Christmas list. So your task is this:

** Task ** 
1. Render a label for each entry in the address book, but only if isOnChistmasList 
    is set to true! The label should contain the recipient's name and address.
2. Decorate the label with two festive icons from the icons folder. Use whatever 
    colour scheme and layout you think looks good! 

** Stretch goals **
1. Ensure that the label does not get two of the same icon.
2. Create your own CSS Christmas logo to add a personal touch to each label.
*/

const labelsContainer = document.querySelector(".labels-container");

// An array of icon names to use in the labels -> use two different random for each label
const icons = [
  "bauble.png",
  "bow.png",
  "candy-cane.png",
  "deer.png",
  "gifts.png",
  "gingerbread-man.png",
  "santa-hat.png",
  "santa.png",
  "snowflake.png",
  "snowglobe.png",
  "snowman.png",
  "star-bauble.png",
  "star.png",
  "stocking.png",
  "tree.png",
  "trees.png",
  "wreath.png",
];

let labelsNodeList = [];

addresses.forEach((entry) => {
  if (entry["isOnChristmasList"] === true) {
    // Generate two random numbers in one shot
    const [icon1, icon2] = generateRandomIndexes();
    // Create a div element with ".label" class assigned
    const card = document.createElement("div");
    card.className = "label";
    // Create elements from each object property
    const name = document.createElement("h1");
    name.innerHTML = entry.name;
    const address = document.createElement("h2");
    address.innerHTML = entry["address line 1"];
    const town = document.createElement("h3");
    town.innerHTML = entry.town;
    const state = document.createElement("h4");
    state.innerHTML = entry.state;
    const country = document.createElement("h5");
    country.innerHTML = entry.country;
    // Create two imgs with the random icons
    const leftIcon = document.createElement("img");
    leftIcon.className = "left-icon";
    leftIcon.setAttribute("src", `./icons/${icons[icon1]}`);
    const rightIcon = document.createElement("img");
    rightIcon.className = "right-icon";
    rightIcon.setAttribute("src", `./icons/${icons[icon2]}`);
    // Append created childs to card
    card.append(name, address, town, state, country, leftIcon, rightIcon);
    // Push card to labelsNodeList
    labelsNodeList.push(card);
  }
});

labelsContainer.append(...labelsNodeList);

function generateRandomIndexes() {
  const [icon1, icon2] = Array.from({ length: 2 }, () =>
    Math.floor(Math.random() * icons.length)
  );
  if (icon1 === icon2) {
    return generateRandomIndexes();
  }
  return [icon1, icon2];
}
