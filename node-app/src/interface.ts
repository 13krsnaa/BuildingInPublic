// Function to check user is legal or not

function isLegal(user: {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
}): boolean {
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

// function to greet user
function greet(user: {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
}) {
  console.log(`Hello ${user.firstName}`);
}

greet({
  firstName: "keshav",
  lastName: "saxena",
  email: "thekeshavsaxena@gmail.com",
  age: 20,
});
