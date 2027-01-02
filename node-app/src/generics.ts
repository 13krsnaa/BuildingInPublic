// type Input = string | number;

// function firstEl(arr: Input[]) {
//   return arr[0];
// }

// const value = firstEl(["keshav", "Saxena", 1,2]);

// // console.log(value.toUpperCase());  // problem 1

//now the sollution to this problem

function firstEl<T>(arr: T[]) {
  return arr[0];
}

const value = firstEl<string>(["keshav", "Saxena"]);
const value2 = firstEl<number>([12, 3]);
console.log(value.toUpperCase());
