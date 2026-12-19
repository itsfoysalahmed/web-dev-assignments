const fruits = ["Mango", "Guava", "Lychee", "Banana", "Watermelon"];
console.log(fruits[0]);
console.log(fruits[fruits.length - 1]);
fruits.push("Pineapple");
console.log(fruits);

// Student Object
const students = {
  name: "Foysal Ahmed",
  age: 30,
  city: "Dhaka",
  PhoneNo: +8801804239120,
};
console.log(students.name);
students.age = 25;
console.log(students);

// Arry of Objects
const studentsList = [
  {
    name: "Osman goni",
    age: 28,
    city: "Dhaka",
    PhoneNo: +603847363523,
  },
  {
    name: "Joydev",
    age: 25,
    city: "Dhaka",
    PhoneNo: +60354367743,
  },
  {
    name: "Foysal",
    age: 27,
    city: "Dhaka",
    PhoneNo: +966560485328,
  },
];
console.log(studentsList[1].name);

//                       ****/ Paractice All Method*********

//  Lenght Method
const cars = ["Bus", "Rickshaw", "Bicycle", "Train", "car"];
console.log(cars.length);

// push() Method
const birds = ["Crow", "Sparrow", "Parrot", "Duck"];
birds.push("Peacock");
console.log(birds);

// Pop Method
const animals = ["Cow", "Goat", "cat", "Tiger"];
animals.pop();
console.log(animals);

//Shift Method
const fish = ["Hilsa", "Rohu", "Catla", "Prawn", "Catfish"];
fish.shift();
console.log(fish);

//UnShift Method
const flowers = ["Rose", "Water Lily", "Lotus", "Marigold"];
flowers.unshift("Jasmine");
console.log(flowers);

// IndexOf Method
const colors = ["red", "green", "blue", "Yellow", "white", "black"];
console.log(colors.indexOf("black"));

// Includs Method
const vegetables = ["potato", "Tomato", "brinjal", "carrot", "Onion"];
console.log(vegetables.includes("carrot"));

// Find Method -- Function
const number = [1, 2, 3, 4, 5, 6, 7, 8, 9];
function checkNumber(index) {
  return index > 5;
}
let result = number.find(checkNumber);
console.log(result);

// sort Methods
const alpha = ["k", "l", "m", "n", "a", "b,", "c", "h", "i"];
console.log(alpha.sort());
console.log(alpha.reverse());

//  slice Method
const countries = ["Bangladesh", "India", "Japan", "Canda", "Brazil"];
console.log(countries.slice(0, 3));
console.log(countries);

// splice method
const sports = ["Cricket", "Football", "Bedminton", "Tennis", "Hockey"];
console.log(sports.splice(1, 2));
console.log(sports);

// join Method
const tags = ["HTML", "CSS", "Javascript"];
const text = tags.join("");
console.log(text);

// concat method

const boys = ["sakib", "Tamim"];
const girls = ["Amrin", "Keya Apu"];
const allStudents = boys.concat(girls);
console.log(allStudents);

// isArray method
const apiData = [10, 20, 30];
const web = "gemini";
console.log(Array.isArray(apiData));
console.log(Array.isArray(web));

// at Method
const orders = ["order #101", "Order #102", "Order #103"];
console.log(orders.at(-1));

//toSpliced method
const orginal = ["A", "B", "C"];
console.log(orginal.toSpliced(1, 1));
console.log(orginal);

// flat method
const nested = [1, 2, [3, 4], [5, 6]];
console.log(nested.flat());
