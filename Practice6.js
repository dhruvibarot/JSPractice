// *Scenario:*
// Analyze the output.

// js
// console.log("Start");

// setTimeout(() => console.log("Timeout"), 0);

// Promise.resolve().then(() => console.log("Promise"));

// (async function () {
//   console.log("Async start");
//   await null;
//   console.log("Async end");
// })();

// console.log("End");

// *Tasks:*

// 1. Predict the exact output order

console.log("Start");

setTimeout(() => console.log("Timeout"), 0);

Promise.resolve().then(() => console.log("Promise"));

(async function () {
  console.log("Async start");
  await null;
  console.log("Async end");
})();

console.log("End");
