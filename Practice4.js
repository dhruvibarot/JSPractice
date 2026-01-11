// *Scenario:*
// You’re tracking *unique visitors* on a website.

// js
// const visits = [
//   "user1", "user2", "user1",
//   "user3", "user2", "user4"
// ];

// *Tasks:*

// 1. Find unique users using a *Set*
// 2. Count how many times each user visited using:

//    * an *Object*
//    * a *Map*

const visits = ["user1", "user2", "user1", "user3", "user2", "user4"];

const uniqevisitor = new Set(visits);
console.log(uniqevisitor);

const countObj = {};

for (let user of visits) {
  countObj[user] = (countObj[user] || 0) + 1;
}

console.log(countObj);

const countMap = new Map();

for (let user of visits) {
  countMap.set(user, (countMap.get(user) || 0) + 1);
}

console.log(countMap);
