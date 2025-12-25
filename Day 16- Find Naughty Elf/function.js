import { workshopData } from "/data.js";

/*
Santa has grown suspicious that one of his elves isn't playing fair. 
The elves are paid well to make toys but Santa thinks one of the elves 
is keeping some of the toys he has made (and probably selling them on 
the black market in one of Laplands dodgier neighbourhoods.)

Santa has written a script to recursively look over the data and find discrepancies. 
But Santa is not so great at coding and he has got bugs he can't resolve.

This code should:
 - Traverse through all elves.
 - Traverse toysShipped, summing up toy counts across regions and subregions.
 - Compare the aggregated counts with toysMade to determine discrepancies.
But it doesn't!

Your task: debug this code - there are two bugs to find! 

Stretch Goal

- Recursion is hard! Delete everything in index.js and start again from scratch. 
You don't have to do it the same way. Perhaps you can find a better way.
 
*/

let elfsData = [...workshopData];

findNaughtyElf(elfsData);

// Function to find the naughty elf
function findNaughtyElf(elfs) {
  let naughtyElf;
  elfs.forEach((elf) => {
    const elfToysMadeCount = getToysMade(elf);
    const elfToysShippedCount = getToysShipped(elf);
    if (elfToysMadeCount !== elfToysShippedCount) {
      naughtyElf = elf.name;
    }
  });
  console.log(`Naughty Elf is: ${naughtyElf}`);
}

// Function to get the toys made count for each elf
function getToysMade(elf) {
  const elfToysMade = Object.values(elf.toysMade);
  return elfToysMade.reduce((count, next) => count + next);
}

// Function to traverse deeply nested objects dynamically and return values
function getToysShipped(elf) {
  let shippedArray = [];

  function traverse(toysShipped) {
    if (typeof toysShipped === "object" && toysShipped !== null) {
      const keys = Object.keys(toysShipped);
      // If each key's value is not object, push it's value
      if (
        keys.every(
          (key) =>
            typeof toysShipped[key] !== "object" || toysShipped[key] === null
        )
      ) {
        shippedArray.push(...Object.values(toysShipped));
      } else {
        // If the key's value is an object, we recurse to find last nested object
        keys.forEach((key) => traverse(toysShipped[key]));
      }
    }
  }

  traverse(elf.toysShipped);
  shippedArray = shippedArray.filter((ele) => typeof ele !== "string");

  return shippedArray.reduce((count, next) => count + next);
}
