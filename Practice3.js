// Scenario:*
// You are building a *user profile system*.

// js
// const user = {
//   id: 1,
//   name: "Aarav",
//   address: {
//     city: "Delhi",
//     country: "India"
//   },
//   skills: ["JS", "React"]
// };

// *Tasks:*

// 1. Extract name and city using *destructuring*
// 2. Add a new skill without mutating the original array
// 3. Create a new user object with an added field isActive: true
// 4. Write a function that accepts *any number of skills* using rest operator

const user = {
  id: 1,
  name: "Aarav",
  address: {
    city: "Delhi",
    country: "India",
  },
  skills: ["JS", "React"],
};

const {
  name,
  address: { city },
} = user;

console.log(city);

const newskill = [...user.skills, "node"];
console.log(user);

const updateSkill = {
  user,
  skills: newskill,
  isActive: true,
};

console.log(updateSkill);

function addSkill(...skill) {
  return skill;
}

console.log(addSkill("JS", "React", "C"));
