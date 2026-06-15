// How would you get a new array from an original array with all elements doubled?

// Example 1: Standard IntegersInput: [1, 2, 3, 4, 5]Output: [2, 4, 6, 8, 10]

// Example 2: Negative NumbersInput: [-2, -4, 0, 3]Output: [-4, -8, 0, 6]

// Example 3: Decimals (Floating Point)Input: [1.5, 2.25, 0.5]Output: [3.0, 4.5, 1.0]

// Example 4: Single ElementInput: [7]Output: [14]

// Example 5: Empty ArrayInput: []Output: []

function doubleArray(arr) {
    return arr.map(num => num * 2);
}

console.log(doubleArray([1, 2, 3, 4, 5])); // [2, 4, 6, 8, 10]
console.log(doubleArray([-2, -4, 0, 3])); // [-4, -8, 0, 6]
console.log(doubleArray([1.5, 2.25, 0.5])); // [3.0, 4.5, 1.0]
console.log(doubleArray([7])); // [14]
console.log(doubleArray([])); // []