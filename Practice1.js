// Scenario:
// You receive mixed user input from a form.
// const inputs = ["10", 20, "30px", null, undefined, true, false];
// Tasks:
// Convert only valid numeric values into numbers.
// Ignore values that cannot be converted to a number.
// Calculate the sum of valid numbers.
// If the sum is:
// > 50 → return "High"
// <= 50 → return "Low"

const inputs = ["10", 20, "30px", null, undefined, true, false];

let sum = 0;

for (let value of inputs) {
  const num = Number(value);

  if (!isNaN(num)) {
    sum += num;
  }
  //   console.log(num);
}

if (sum > 50) {
  console.log("Sum is High");
} else {
  console.log("Sum is Low");
}

console.log("Total Sum :", sum);
