import shoppingList from "./shoppingList.js";
/*
    You're shopping for holiday gifts, but money is tight
    so we need to consider the cheapest items first.
    Use JavaScript's built-in array sort() (or toSorted()) method to
    write a function that returns an array of products sorted 
    by price, cheapest to most expensive. 
    
    Log the sorted array to the console to double-check you
    solved it correctly.
*/

function sortProducts(list) {
  return list.map((item) => item.price).toSorted((a, b) => a - b);
}

const listByCheapest = sortProducts(shoppingList);

console.log(listByCheapest);

/**
 * Stretch goals:
 *
 * 1. Log the items to the console in a more formatted way,
 *    like this (one item per line):
 *
 *    💕: $0
 *    🍬: $0.49
 *    🍫: $0.99
 *    🍭: $1.99
 *    🧁: $2.99
 *    ...etc.
 *
 * 2. Create a UI for this by displaying the unsorted items first, then
 *    having a button that will sort the items on the page by price.
 */

// You have an array of values, and want to return an adjacent array of indexes for these values in their original array
// Create a new array and foreach the values array return the original index of value

/*
const item = shoppingList.find((item) => item.price === 13.99);
console.log(item);
console.log(shoppingList.indexOf(item));
*/

function findItemsIndexes(sortedPrices) {
  const usedIndices = new Set(); // Track already used indices

  return sortedPrices.map((price) => {
    const priceIndex = shoppingList.findIndex(
      (item, index) => item.price === price && !usedIndices.has(index) // Find the first unmatched item
    );
    usedIndices.add(priceIndex); // Mark this index as used
    return priceIndex;
  });
}

const productsIndexes = findItemsIndexes(listByCheapest);
console.log(productsIndexes);

productsIndexes.forEach((index) => {
  const product = shoppingList[index];
  console.log(`${product.product}: $${product.price}`);
});

/* 
    Better optimized Mapping Solution:
    function findItemsIndexes(sortedPrices) {
        // Create a map of prices to their indexes in shoppingList
        const priceToIndexMap = shoppingList.reduce((map, item, index) => {
        map[item.price] = index; // Assign the price property to new map object to an index value
        return map;
        }, {});

        // Map sortedPrices to their indexes using the lookup map
        return sortedPrices.map((price) => priceToIndexMap[price]);
    }
    ----------------Explanation------------------
    
    Your implementation works but has some inefficiencies. Specifically, using `find()` and then `indexOf()` inside `map()` means you're iterating over the `shoppingList` multiple times for each price in `sortedPrices`. This results in a time complexity of **O(n²)** for large datasets.

### **Optimized Approach**
You can improve this by creating a **lookup map** of prices to their corresponding indexes beforehand. This approach reduces redundant iterations and makes the function more efficient.

### **How This Works**

1. **Build the Price-to-Index Map**:
   - Use `reduce()` to create a mapping of `price` to its corresponding index in `shoppingList`.
   - Example Map: `{ 49.99: 0, 135.99: 1, 19.99: 2 }`.

2. **Efficient Lookup**:
   - Use `map()` to transform `sortedPrices` into the corresponding indexes by referring to the `priceToIndexMap`.

---

### **Benefits**
- **Time Complexity**: The refactored solution has a time complexity of **O(n + m)**:
  - **O(n)** for building the map, where `n` is the length of `shoppingList`.
  - **O(m)** for mapping `sortedPrices`, where `m` is the length of `sortedPrices`.

- **Readability**: The code is concise and clearly separates the lookup creation and mapping logic.

---
*/
