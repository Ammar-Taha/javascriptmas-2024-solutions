/*
The cool people of Lapland are bored of traditional social media and have decided to build 
their own app called Northagram...and they need your help!

This is how the app should work:
- It displays circular avatars of the friends who have uploaded pictures lately. 
    These avatars have a white border.
- Underneath, it cycles through the friends' pictures displaying each for 1.5 seconds. 
    (There's an animated snowman loading state before pictures load.)
- While a friend's pictures are being displayed, that friend's avatar gets a red border.
- This red border reverts to white when their pictures have finished being displayed.
- When all of the images have been displayed, the user should see a message 
    "Refresh to load latest images". All avatars should have a white border at this point.

Stretch Goals for dedicated Social Media Engineers

- Add captions to the images.
- Refactor your code to use generators!
- Grey out the avatar after that friend's pictures have been displayed.
- Make it so clicking on an image pauses the timer.
- Add left and right arrow overlays to the image so users can scroll back and forth.
*/

import { feedData } from "./data.js";

const friends = [...feedData];
const snowManLoading = document.querySelector(".ux-loading");
const feedAvatarsDisplay = document.querySelector(".feed-avatars");
const feedImagesDisplay = document.querySelector(".feed-images");

// Stop animation after loading the DOM
snowManLoading.addEventListener("animationiteration", (e) => {
  if (e.animationName === "myAnim") {
    snowManLoading.innerHTML = "";
  }
});

// Creating the avavtars
let avatarNodeList = [];

for (const friend of friends) {
  const avatarDiv = document.createElement("div");
  avatarDiv.className = "avatar";
  avatarDiv.style.backgroundImage = `url(Images/${friend.avatarUrl})`;
  avatarNodeList.push(avatarDiv);
}
feedAvatarsDisplay.append(...avatarNodeList);
const feedAvatars = document.querySelectorAll(".avatar");

// Feature images holder
const friendImage = document.createElement("img");
feedImagesDisplay.appendChild(friendImage);

// Utilize the friends array
setTimeout(() => {
  // The message
  feedAvatars[0].classList.add("highlight");
  displayFriend(friends[0], feedImagesDisplay);
  setTimeout(() => {
    feedAvatars.forEach((avatar) => avatar.classList.remove("highlight"));
    feedAvatars[1].classList.add("highlight");
    displayFriend(friends[1], feedImagesDisplay);
  }, 1500 * 3);
  setTimeout(() => {
    feedAvatars.forEach((avatar) => avatar.classList.remove("highlight"));
    feedAvatars[2].classList.add("highlight");
    displayFriend(friends[2], feedImagesDisplay);
  }, 1500 * 6);
  setTimeout(() => {
    feedImagesDisplay.innerHTML = "Refresh to load latest images";
  }, 1500 * 9);
}, 1000);

// Modular function that displays one friend record
function displayFriend(friendObject) {
  let currentImgIndex = 0;
  friendImage.setAttribute(
    "src",
    `Images/${friendObject.features[currentImgIndex].imageUrl}`
  );
  friendImage.setAttribute("alt", friendObject.features[currentImgIndex].alt);
  friendImage.className = "feature-image";
  // Update the image url
  const imgInterval = setInterval(() => {
    currentImgIndex++;
    if (currentImgIndex >= friendObject.features.length) {
      clearInterval(imgInterval);
      return;
    }
    friendImage.setAttribute(
      "src",
      `Images/${friendObject.features[currentImgIndex].imageUrl}`
    );
    friendImage.setAttribute("alt", friendObject.features[currentImgIndex].alt);
  }, 1500);
}

console.log(friends);
