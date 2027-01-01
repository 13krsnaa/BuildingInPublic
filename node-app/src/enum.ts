// type keyInput = "up" | "down" | "left" | "right" | "enter" | "escape";

// function doSomething(keyPressed : ){

//      // here we will write function
// }

// doSomething("up"); // valid
// doSomething("down"); // valid
// doSomething("leftaer");

//using enum to define the key points

enum keyInput {
  up,
  down,
  left,
  right,
}

function doSomething(keyPressed: keyInput) {
  // do here
  console.log(`key pressed is ${keyInput}`);
}

doSomething(keyInput.right);
doSomething(keyInput.down);
