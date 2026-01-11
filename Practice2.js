// Scenario:
// Create a discount system.

// Requirements:

// const discount10 = createDiscount(10);
// discount10(200); // 180

// const discount20 = createDiscount(20);
// discount20(500); // 400

// Tasks:

// createDiscount should return a function

// Inner function should remember the discount value

// Use closures

// Implement using currying

function createDiscount(discount) {
  return function (price) {
    return price - (price - discount) / 100;
  };
}

const dis = createDiscount(20);
console.log(dis(100));
