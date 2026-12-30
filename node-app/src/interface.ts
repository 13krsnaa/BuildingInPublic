// Function to check user is legal or not

// function isLegal(user: {
//   firstName: string;
//   lastName: string;
//   email: string;
//   age: number;
// }): boolean {
//   if (user.age >= 18) {
//     return true;
//   } else {
//     return false;
//   }
// }

// console.log(
//   isLegal({
//     firstName: "keshav",
//     lastName: "saxena",
//     email: "thekeshavsaxena@gmail.com",
//     age: 20,
//   }),
// );

// // function to greet user

// function greet(user: {
//   firstName: string;
//   lastName: string;
//   email: string;
//   age: number;
// }) {
//   console.log(`Hello ${user.firstName}`);
// }

// greet({
//   firstName: "keshav",
//   lastName: "saxena",
//   email: "thekeshavsaxena@gmail.com",
//   age: 20,
// });

// ab agar mai aise koi or function bnaunga to mujhe har baar is user ko type assing krna pdega

// to isi ko prevent krne ke liye ham interfaces ka use krte hai

//New code after declaring interfaces

interface User {
  firstName: string;
  lastName: string;
  email?: string;
  age: number;
}

function isLegal(user: User): boolean {
  if (user.age >= 18) {
    return true;
  } else {
    return false;
  }
}

console.log(
  isLegal({
    firstName: "keshav",
    lastName: "saxena",
    email: "thekeshavsaxena@gmail.com",
    age: 20,
  }),
);

function greet(user: User) {
  console.log(`Hello ${user.firstName}`);
  console.log(`email : ${user.email ?? "Not provided"}`);
}

greet({
  firstName: "keshav",
  lastName: "saxena",

  age: 20,
});
