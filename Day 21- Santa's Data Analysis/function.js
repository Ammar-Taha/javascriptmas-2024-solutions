import { toysRequested } from "./data.js";

/*
The run up to Christmas is quite a data-intensive time for Santa. 
In order to understand market trends, Santa's Data Elves have collated sample children’s 
wish list data from 4 locations and now need to know which was the most popular 
toy requested overall. This will help with procurement for next year. 

**Task**
- Your task is to find the most requested toy from the array of objects “toysRequested”. 
    But remember: some toys appear in more than one location!

Expected output: "The most popular toy is 🎲 board games with 9000 requests.""

**Stretch Goal**
- Complete this challenge using the .flatMap() method to work with the various 
    "toys" arrays.
*/

function extractToysInfo() {
  const toysObjects = toysRequested.flatMap((location) => location.toys);
  const toysNames = Array.from(
    new Set(toysObjects.flatMap((toyObject) => Object.keys(toyObject)))
  );
  // Accumulating the requsts for each toy
  for (let i = 0; i < toysNames.length; i++) {
    let toyRequests = 0;
    for (let j = 0; j < toysObjects.length; j++) {
      const toyKey = Object.keys(toysObjects[j])[0];
      const toyValue = Object.values(toysObjects[j])[0];
      if (toysNames[i] === toyKey) {
        toyRequests += toyValue;
      }
    }
    toysNames[i] = {
      toyName: toysNames[i],
      totalRequests: toyRequests,
    };
  }
  return toysNames.reduce((max, toy) => {
    return toy.totalRequests > max.totalRequests ? toy : max;
  });
}
const targetToy = extractToysInfo();
console.log(targetToy);

console.log(
  `The most popular toy is ${targetToy.toyName} with ${targetToy.totalRequests} requests.`
);
