// type keyInput = "up" | "down" | "left" | "right" | "enter" | "escape";

// function doSomething(keyPressed : ){

//      // here we will write function
// }

// doSomething("up"); // valid
// doSomething("down"); // valid
// doSomething("leftaer");

//using enum to define the key points

// enum keyInput {
//   up = "up",
//   down = "down",
//   left = "left",
//   right = "right",
// }

// function doSomething(keyPressed: keyInput) {
//   // do here
//   console.log(`key pressed is ${keyPressed}`);
// }

// doSomething(keyInput.right);
// console.log(keyInput.down);
// console.log(keyInput.down);

enum Direction {
  Up = 1,
  Down,
  Left,
  Right,
}

function doSomething(keyPressed: Direction) {
  // do something.
}

doSomething(Direction.Up);
console.log(Direction.Up);
console.log(Direction.Down);
