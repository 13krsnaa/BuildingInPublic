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

//defining multiple types usin type

// function greet(id: number | string) {
//   console.log(`hello ${id}`);
// }

// greet(1);
// greet("1");

// type greetArg = number | string;
// function greet(id: greetArg) {
//   console.log(`hello ${id}`);
// }

// greet(1);
// greet("1");

//Intersection types :
//yha multiple types ko combine krne ke liye ek type bnate hai

type Employee = {
  name: string;
  startDate: Date;
};

type Manager = {
  name: string;
  organization: string;
};

type ManagementEmployee = Employee & Manager;

function greet(employee: ManagementEmployee) {
  console.log(`hello ${employee.name} form ${employee.organization}`);
}

greet({ name: "keshav", startDate: new Date(), organization: "SWE" });
