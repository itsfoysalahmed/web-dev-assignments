function sayHello() {
  return "Hello World";
}
let message = sayHello();
console.log(sayHello());
console.log(message);

function multiply(a, b) {
  return a * b;
}
let result = multiply(2, 2);
console.log(result);

function add(a, b) {
  return a + b;
}
console.log(add(2, 4));
console.log(add(2, 7));
console.log(add(6, 4));
console.log(add(9, 4));

let carName = "volvo";
let text = "Global Outside: " + typeof carName;

// document.getElementById("demo2").innerHTML = text;

function myFunction() {
  let carName = "volvo";
  let text = "Inside: " + typeof carName;
  console.log(text);
  console.log(carName);
  return text;

  // document.getElementById('demo').innerHTML = text;
}
let text1 = myFunction();
console.log(text1);

let text3 = "The temperature is " + toCelsius(77) + " Celsius";
// document.getElementById("demo3").innerHTML = text3;

function toCelsius(fahrenheit) {
  return (5 / 9) * (fahrenheit - 32);
}

function greet(name) {
  return "Hello " + name;
}
let fname = greet("Foysal");
// document.getElementById("demo4").innerHTML = fname;

function sayHello() {
  return "Hello World";
}
function showHello() {
  document.getE;
}
function sayHello(name) {
  return "Hello" + name;
}
let fName = sayHello(" Foysal");
console.log(fName);

function fullName(firstName, lastName) {
  return firstName + " " + lastName;
}
let name = fullName("Foysal", "Ahmed");
console.log(name);
function myFunction(x = 10, y = 10) {
  return x + y;
}
let result2 = myFunction();
console.log(result2);

function sayHello() {
  return "Hello World";
}
let message2 = sayHello();
console.log(message2);

function multiply(a, b) {
  return a * b;
}
let total2 = multiply(3, 4) + 2;
console.log(total2);

function multiply(a, b) {
  return a + b;
}
console.log(multiply(2, 2));
function multiply(a, b) {
  return a * b;
}
let res3 = multiply(3, 3);
console.log(res3);

function checkAge(age) {
  if (age < 18) {
    return "too young";
  }
  return "access granted";
}
let age = checkAge(26);
console.log(age);

let x = 5;
let y = 6;

function multiply(a, b) {
  return a * b;
}
let mul = multiply(x, y);
console.log(mul);

let multiply4 = function (a, b) {
  return a + b;
};
let z = multiply4(3, 4);
console.log(z);

function price(sale) {
  return sale();
}

let bue = function () {
  return 111111;
};
let resultt = price(bue);
console.log(resultt);

const sky = (a, b) => a + b;
let bbb = sky(3, 3);
console.log(bbb);

let love = (name) => name;
let llove = love("Amrin");
console.log(llove);

// next arrow function
const firstNumber = Number(prompt("Enter first Number"));
const secondNumber = Number(prompt("Enter first Number"));

console.log(firstNumber + secondNumber);
