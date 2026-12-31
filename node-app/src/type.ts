// interface  or type similar hi h par kuch cheze alag h jese
// types me ham ek se jyada types declare kar sakte hai

// interface  User {
//   firstName: string;
//   lastName: string;
//   age: number;
// }

// yha User  , ki jagah par userName is liye use kia kyuki dusri file me user phle se declare tha
//and we cant use it again until we export this function

//  type UserName = {
//   firstName: string;
//   lastName: string;
// };

function greet(id: number | string) {
  console.log(`hello ${id}`);
}

greet(1);
greet("1");
