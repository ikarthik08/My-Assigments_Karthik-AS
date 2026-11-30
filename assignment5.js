//Array Method Implementation

let carBrands = ["Toyota", "Honda", "Hyundai"];
console.log("Initial array:", carBrands);

// 1. push() - Add elements to the end of an array
carBrands.push("Kia", "Tata");
console.log("1. After push():", carBrands);

// 2. pop() - Remove the last element
let removedLast = carBrands.pop();
console.log("2. After pop():", carBrands, "| Removed:", removedLast);

// 3. shift() - Remove the first element
let removedFirst = carBrands.shift();
console.log("3. After shift():", carBrands, "| Removed:", removedFirst);

// 4. unshift() - Add an element at the beginning
carBrands.unshift("Mahindra");
console.log("4. After unshift():", carBrands);

// 5. includes() - Check whether an element exists 
let hasHyundai = carBrands.includes("Hyundai");
console.log("5. Includes 'Hyundai'?:", hasHyundai);

// 6. indexOf() - Find the position (index) of an element 
let hyundaiIndex = carBrands.indexOf("Hyundai");
console.log("6. Index of 'Hyundai':", hyundaiIndex);

// 7. join() - Convert array elements into a single string
let brandString = carBrands.join(", ");
console.log("7. Joined string:", brandString);

// 8. reverse() - Reverse the order of elements in place
carBrands.reverse();
console.log("8. After reverse():", carBrands);

// 9. sort() - Sort elements in place 
carBrands.sort();
console.log("9. After sort():", carBrands);

/////////////////////////////////////////////////////////////////////////////////////////

//Home Assignment: Arrays_sum of numbers
const numbers = [10, 25, 30, 15, 20];
let sum = 0
for (let i = 0; i < numbers.length; i++) {
    sum= sum+ numbers[i]; 

console.log("Total sum:", sum);
}