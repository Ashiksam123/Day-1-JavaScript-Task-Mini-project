// task-1

console.log("Hello, JavaScript!");


// task-2
let name = "Alice";
let age = 28;
let country = "India";

console.log("Name:", name);
console.log("Age:", age);
console.log("Country:", country);

// task-3

    var varVariable = "I am var";
    let letVariable = "I am let";
    const constVariable = "I am const";

  console.log(varVariable);   
  console.log(letVariable);   
  console.log(constVariable);

  // task-4
let names = "Alice";           
let ages = 30;                 
let isStudent = true;        
let hobbies = ["reading", "music"];
let person = { name: "Bob", age: 25 }; 
let nothing = null;           
let notDefined;              

console.log("Type of names:", typeof name);           
console.log("Type of ages:", typeof age);             
console.log("Type of isStudent:", typeof isStudent); 
console.log("Type of hobbies:", typeof hobbies);     
console.log("Type of person:", typeof person);       
console.log("Type of nothing:", typeof nothing);     
console.log("Type of notDefined:", typeof notDefined); 

// task-5
let userProfile = {
  name: "Alice",
  age: 22,
  isStudent: true
};

console.log("Name:", userProfile.name);
console.log("Age:", userProfile.age);
console.log("Is Student:", userProfile.isStudent);


// task-6
let favoriteColors = ["Blue", "Green", "Purple", "Red", "Yellow"];

console.log("Favorite Colors:", favoriteColors);

console.log("Listing each color:");


// task-7
let str = "100";
let numFromString = Number(str);
console.log("Converted to number:", numFromString); // Output: 100
console.log("Type:", typeof numFromString);         // Output: number

let num = 100;
let strFromNumber = String(num);
console.log("Converted to string:", strFromNumber); // Output: "100"
console.log("Type:", typeof strFromNumber);         // Output: string

// task-8
let number = 42;
let isEven = number % 2 === 0;

console.log("Is the number even?", isEven);

// task-9
let valueNull = null;
let valueUndefined;

console.log("Value of valueNull:", valueNull);               
console.log("Value of valueUndefined:", valueUndefined);     

// task-10
let id1 = Symbol("userID");
let id2 = Symbol("userID");

console.log("Symbol 1:", id1);
console.log("Symbol 2:", id2);
console.log("Are the symbols equal?", id1 === id2); // Output: false

// task-11
let bigNumber = 1234567890123456789;

console.log("BigInt value:", bigNumber);
console.log("Type of bigNumber:", typeof bigNumber); 

// task-12
let numbers = 15;
let result;
if (numbers % 2 === 0) {
  result = "Even";
} else {
  result = "Odd";
}

console.log("The number is:", result);

// task-13
let celsius = 25;
let fahrenheit = (celsius * 9/5) + 32;

console.log(celsius + "°C is equal to " + fahrenheit + "°F");

