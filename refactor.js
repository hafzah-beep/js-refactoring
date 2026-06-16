// ================================
// 1. EVEN NUMBERS REFACTORING
// ================================

// Versi Tidak Efisien
function getEvenNumbersOld(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      result.push(arr[i]);
    }
  }

  return result;
}

// Versi Refactor (ES6)
function getEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}

console.log("Even Numbers:");
console.log(getEvenNumbers([1, 2, 3, 4, 5, 6]));


// ================================
// 2. DOM OPTIMIZATION
// ================================

// Versi Tidak Efisien
/*
const list = document.getElementById("list");

for (let i = 0; i < 100; i++) {
  list.innerHTML += "<li>Item " + i + "</li>";
}
*/

// Versi Optimized
function renderList() {
  const list = document.getElementById("list");

  let items = "";

  for (let i = 0; i < 100; i++) {
    items += `<li>Item ${i}</li>`;
  }

  list.innerHTML = items;
}


// ================================
// 3. FIND DUPLICATES REFACTORING
// ================================

// Versi Tidak Efisien O(n²)
function findDuplicatesOld(arr) {
  let duplicates = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        duplicates.push(arr[i]);
      }
    }
  }

  return duplicates;
}

// Versi Optimized O(n)
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();

  arr.forEach((item) => {
    if (seen.has(item)) {
      duplicates.add(item);
    } else {
      seen.add(item);
    }
  });

  return [...duplicates];
}

console.log("\nDuplicates:");
console.log(
  findDuplicates([1, 2, 3, 2, 4, 5, 1, 6, 3])
);