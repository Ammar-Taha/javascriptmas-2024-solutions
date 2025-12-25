const elfFirstNames = [
  "Aurora",
  "Blitzen",
  "Crispin",
  "Dazzle",
  "Evergreen",
  "Frost",
  "Glimmer",
  "Holly",
  "Icicle",
  "Joyful",
  "Kringle",
  "Luna",
  "Merry",
  "Nutmeg",
  "Olwen",
  "Pine",
  "Quill",
  "Razzle",
  "Sparkle",
  "Tinsel",
  "Umbra",
  "Vixen",
  "Whisk",
  "Xylo",
  "Yule",
  "Zippy",
];

const elfLastNames = [
  "Applecheeks",
  "Bells",
  "Candycane",
  "Dazzlebright",
  "Everbright",
  "Frostwhisk",
  "Gingersnap",
  "Hollyberry",
  "Icestorm",
  "Jovial",
  "Kindleflame",
  "Lightwhisper",
  "Merrysprout",
  "Nutcracker",
  "Oakenleaf",
  "Peppermint",
  "Quicksilver",
  "Raindrop",
  "Snowdust",
  "Twinkletoes",
  "Underwood",
  "Velvet",
  "Winterberry",
  "Xylospark",
  "Yuletide",
  "Zestwind",
];

/*
 * 🎅 Task:
 * - Generate an elf first and last name that matches the user’s first and last name
 *      initials, then display it on the screen.
 * - Example: if the user’s name is "John Doe," the elf name could be "Joyful Dazzle."
 * - Display the generated elf names in the "Registered Employees" list.
 */

/*
 * 🌟 Stretch Goals:
 * - Generate the elf names using an LLM API (like HuggingFace).
 * - Don't save the same name twice. (not necessary for the normal task)
 * - Make sure to use Scrimba's environment variables feature so you don't expose
 *   your API key
 */

const firstNameInput = document.querySelector(".first-name");
const lastNameInput = document.querySelector(".last-name");
const elfNameDisplay = document.getElementById("elf-name-display");
const generateButton = document.getElementById("generate-btn");
const elfNamesList = document.getElementById("elf-names-list");

// Display data from Local Storage
displayElfsNames();

generateButton.addEventListener("click", () => {
  const firstNameSuggest = getMatchedName(
    firstNameInput.value[0].toUpperCase(),
    elfFirstNames
  );
  const lastNameSuggest = getMatchedName(
    lastNameInput.value[0].toUpperCase(),
    elfLastNames
  );
  elfNameDisplay.innerHTML = `${firstNameSuggest} ${lastNameSuggest}`;
  let registeredEmployees =
    JSON.parse(localStorage.getItem("regEmployees")) || [];
  registeredEmployees.push({
    firstName: firstNameSuggest,
    lastName: lastNameSuggest,
  });
  localStorage.setItem("regEmployees", JSON.stringify(registeredEmployees));
  // Display data from Local Storage
  displayElfsNames();
  // Empty Input Fields
  firstNameInput.value = "";
  lastNameInput.value = "";
});

// Function to match the user input to the elf names
function getMatchedName(letter, array) {
  const matchName = array.filter((name) => {
    return name[0] === letter;
  });
  return matchName[0];
}

// Function to fetch the elfs names from the local storage and display them
function displayElfsNames() {
  elfNamesList.innerHTML = "";
  if (localStorage.length > 0) {
    const empsNames = JSON.parse(localStorage.getItem("regEmployees"));
    let elfNodeList = [];
    empsNames.forEach((elfName) => {
      const nameItem = document.createElement("li");
      nameItem.innerHTML = `${elfName["firstName"]} ${elfName["lastName"]}`;
      elfNodeList.push(nameItem);
    });
    elfNamesList.append(...elfNodeList);
  } else {
    elfNamesList.innerHTML = "No Employees Registered at the Moment";
  }
}
