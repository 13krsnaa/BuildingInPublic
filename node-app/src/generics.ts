type Input = string | number;

function firstEl(arr: Input[]) {
  return arr[0];
}

const value = firstEl(["keshav", "Saxena"]);

console.log(value.toUpperCase());
