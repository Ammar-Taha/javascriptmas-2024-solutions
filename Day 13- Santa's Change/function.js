// Santa needs your help to figure out if he has enough money to give everyone change!
/* Your goal will be to return true if everyone gets their correct change, and false if at 
    least one person does not receive their correct change! Use the function below to get started!
*/
// Good luck and happy coding!!
function correctChangeFromSanta(bills) {
  let moneyBag = [];
  let hasChangeLeft = []; // Push false when no change left for bill, and true if there is
  bills.forEach((bill) => {
    if (bill === 5) {
      moneyBag.push(bill);
      hasChangeLeft.push(false); // bill entry has no change
    } else if (bill === 10) {
      // Handling the (bill=10, change=5) case
      const lastFiveIndex = getLastElementIndex(moneyBag, 5);
      if (lastFiveIndex !== -1) {
        // If there is five found
        moneyBag.splice(lastFiveIndex, 1);
        moneyBag.push(bill);
        hasChangeLeft.push(false);
      } else {
        moneyBag.push(bill);
        hasChangeLeft.push(true);
      }
    } else {
      // Handling the (bill=20, change=15) case
      const [lastTenIndex, lastFiveIndex] = [
        getLastElementIndex(moneyBag, 10),
        getLastElementIndex(moneyBag, 5),
      ];
      if (lastTenIndex !== -1 && lastFiveIndex !== -1) {
        [lastTenIndex, lastFiveIndex].map((el) => moneyBag.splice(el, 1));
        moneyBag.push(bill);
        hasChangeLeft.push(false);
      } else {
        moneyBag.push(bill);
        hasChangeLeft.push(true);
      }
    }
  });
  return hasChangeLeft.includes(true) ? false : true;
}

// Functin to retrieve the index of the last added element of specific value
function getLastElementIndex(array, element) {
  const lastElementIndex = array.reduceRight((foundIndex, value, index) => {
    if (value === element && foundIndex === -1) {
      return index;
    }
    return foundIndex;
  }, -1);
  return lastElementIndex;
}

// You can leave this code as is, this will simply console.log() different text depending on if the test case returns true or false. Feel free to add additional test cases if you would like!

// Should return true
if (correctChangeFromSanta([5, 5, 5, 10, 20])) {
  console.log("Nice job Santa, everyone got their correct change!");
} else {
  console.log(
    "Looks like you have some work to do Santa, and bring some money next time!"
  );
}

// Should return false
if (correctChangeFromSanta([5, 5, 10, 10, 20])) {
  console.log("Nice job Santa, everyone got their correct change!");
} else {
  console.log(
    "Looks like you have some work to do Santa, and bring some money next time!"
  );
}
