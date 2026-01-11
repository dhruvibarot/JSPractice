// *Scenario:*
// You’re building a counter object.

// js
// const counter = {
//   count: 0,
//   increment() {
//     setTimeout(function () {
//       this.count++;
//       console.log(this.count);
//     }, 1000);
//   }
// };

// *Tasks:*

// 1. Fix the bug so count increments correctly
// 2. Solve it using:

//    * arrow function
//    * bind

//Arrow function
const counter = {
  count: 0,
  increment() {
    setTimeout(() => {
      this.count++;
      console.log(this.count);
    }, 1000);
  },
};

counter.increment();

//bind
const counter1 = {
  count: 0,
  increment() {
    setTimeout(
      function () {
        this.count++;
        console.log(this.count);
      }.bind(this),
      1000
    );
  },
};

counter1.increment();
