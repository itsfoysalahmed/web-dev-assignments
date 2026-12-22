//01: - একটি Number Positive নাকি Negative বের করো।
let number = -1;
if (number > 0) {
  console.log("Positive");
} else if (number < 0) {
  console.log("Negative");
} else {
  console.log("zero");
}

// 02: - একটি Number Even নাকি Odd বের করো।
let cheakNumber = 1;
if (cheakNumber % 2 === 0) {
  console.log("Even");
} else {
  console.log("odd");
}

// 03: - একজন Student-এর Marks 40 বা তার বেশি হলে Pass, অন্যথায় Fail দেখাও।
let marks = 30;
if (marks >= 40) {
  console.log("pass");
} else {
  console.log("Fail");
}

// 04: - একজন ব্যক্তির Age 18 বা তার বেশি হলে "Adult", অন্যথায় "Minor" দেখাও।
let age = 10;
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

//05:- দুটি Number-এর মধ্যে বড় Number বের করো।
let num1 = 100;
let num2 = 15;
if (num1 > num2) {
  console.log("সবচেয়ে বড় Number " + num1);
} else {
  console.log("সবচেয়ে বড় Number " + num2);
}

//06 :- একটি Number Zero, Positive নাকি Negative বের করো।
let cheakZero = 1;
if (cheakZero > 0) {
  console.log("Positive Number");
} else if (cheakZero < 0) {
  console.log("Nagetive Number");
} else {
  console.log("সমান");
}

// 07:. Marks অনুযায়ী Grade বের করো:
// - 80–100 = A+
// - 70–79 = A
// - 60–69 = A-
// - 50–59 = B
// - 40–49 = C
// - Below 40 = Fail

let cheakGrade = 40;
if (cheakGrade < 0 || cheakGrade > 100) {
} else if (cheakGrade >= 80) {
  console.log("GPA A+");
} else if (cheakGrade >= 70) {
  console.log("GPA A");
} else if (cheakGrade >= 60) {
  console.log("GPA A-");
} else if (cheakGrade >= 50) {
  console.log("GPA B");
} else if (cheakGrade >= 40) {
  console.log("GPA C");
} else {
  console.log("GPA F");
}

//8. তিনটি Number-এর মধ্যে সবচেয়ে বড় Number বের করো।
let a = 100;
let b = 20;
let c = 30;
if (a > b && a > c) {
  console.log("সবচেয়ে বড় Number " + a);
} else if (b > c && b > a) {
  console.log("সবচেয়ে বড় Number " + b);
} else {
  console.log("সবচেয়ে বড় Number " + c);
}

//9. একটি Year Leap Year কিনা বের করো।

//10. একজন ব্যক্তির Age অনুযায়ী Ticket Price নির্ধারণ করো:
//  - Age below 5 = Free
//     - Age 5–12 = 50 Taka
//     - Age 13–59 = 100 Taka
//     - Age 60 or above = 50 Taka

{
  let age = 60;
  if (age < 5) {
    console.log("Free");
  } else if (age <= 12) {
    console.log("50 Taka");
  } else if (age <= 59) {
    console.log("100 Taka");
  } else {
    console.log("50 Taka");
  }
}
// 11. একটি Character Vowel নাকি Consonant বের করো।
let ch = "e";
let vowel = ch.toLowerCase();
if (
  vowel === "a" ||
  vowel === "e" ||
  vowel === "i" ||
  vowel === "o" ||
  vowel === "e"
) {
  console.log("its is vowel");
} else {
  console.log("its consonent");
}

//12. একটি Number 5 এবং 11 উভয় দ্বারা বিভাজ্য কিনা পরীক্ষা করো।

// let num = 55;
// if(num % 5 === 0 && num % 11 === 0){
//   console.log("5 এবং 11 উভয় দ্বারা বিভাজ্য");
// }else{
//   console.log("5 এবং 11 উভয় দ্বারা বিভাজ্য নই");
// }

let num = 55;
if (num % 5 === 0 && num % 11 === 0) {
  console.log("5 এবং 11 উভয় দ্বারা বিভাজ্য");
} else {
  console.log("5 এবং 11 উভয় দ্বারা বিভাজ্য নই");
}

// Switch Case Practice*********
// 13. 1–7 Number দিয়ে Weekday-এর নাম বের করো।

let day = 4;
switch (day) {
  case 1:
    console.log("Saturday");
    break;
  case 2:
    console.log("Sunday");
    break;
  case 3:
    console.log("Monday");
    break;
  case 4:
    console.log("Tuesday");
    break;
  case 5:
    console.log("Wednesday ");
    break;
  case 6:
    console.log("Thursday");
    break;
  case 7:
    console.log("Friday");
    break;
  default:
    console.log("Invalid Day");
}

//14. 1–12 Number দিয়ে Month-এর নাম বের করো।

let mnt = 10;
switch (mnt) {
  case 1:
    console.log("January");
    break;
  case 2:
    console.log("February");
    break;
  case 3:
    console.log("March");
    break;
  case 4:
    console.log("April");
    break;
  case 5:
    console.log("May");
    break;
  case 6:
    console.log("June");
    break;
  case 7:
    console.log("July");
    break;
  case 8:
    console.log("August");
    break;
  case 9:
    console.log("September");
    break;
  case 10:
    console.log("October");
    break;
  case 11:
    console.log("November");
    break;
  case 12:
    console.log("Decembar");
    break;
  default:
    console.log("Invalid");
}
// 15. একটি Calculator তৈরি করো (+, -, *, /)

{
  let a = 15;
  let b = 6;
  let operat = "-";

  switch (operat) {
    case "+":
      console.log(a + b);
      break;
    case "-":
      console.log(a - b);
      break;
    case "*":
      console.log(a * b);
      break;
    case "/":
      console.log(a / b);
      break;
    case "%":
      console.log(a % b);
      break;
    case "**":
      console.log(a ** b);
      break;
    default:
      b;
      console.log("Invalid");
  }

  let c = 10;
  let d = 10;
  let opt = "*";

  if (opt === "+") {
    console.log(c + d);
  } else if (opt === "-") {
    console.log(c - d);
  } else if (opt === "*") {
    console.log(c * d);
  } else if (opt === "/") {
    console.log(c / d);
  } else if (opt === "%") {
    console.log(c % d);
  } else if (opt === "**") {
    console.log(c ** d);
  } else {
    console.log("invalid");
  }
}

// 16. 1–4 Number দিয়ে Menu তৈরি করো:
//     - 1 = Home
//     - 2 = About
//     - 3 = Contact
//     - 4 = Services

let menu = 4;
switch (menu) {
  case 1:
    console.log("Home");
    break;
  case 2:
    console.log("About");
    break;
  case 3:
    console.log("Contact");
    break;
  case 4:
    console.log("Services");
    break;
  default:
    console.log("Invalid");
}

//Ternary Operator Practice
//17. Number Positive নাকি Negative বের করো।
{
  let number = -0;
  let result = number > 0 ? "Positive Number" : "Negative Number";
  console.log(result);
}

// 18. Student Pass নাকি Fail বের করো।

let pasMarks = 32;
let result = pasMarks >= 33 ? "Pass" : "Fall";
console.log(result);

{
  // 19. দুটি Number-এর মধ্যে বড় Number বের করো।

  let num1 = 12;
  let num2 = 111;
  let cheakNumber = num1 > num2 ? "Num1 is big" : "Num2 is big";
  console.log(cheakNumber);
}

{
  // 20. একজন ব্যক্তি ভোট দিতে পারবে কিনা বের করো।
  let age = 25;
  let needAge = age >= 18 ? "You Can vote" : "You canNot vote";
  console.log(needAge);
}

{
  // 21. একটি Login System তৈরি করো। Username ও Password সঠিক হলে "Login Successful", অন্যথায় "Invalid Username or Password" দেখাবে।

  let saveUserName = "Foysal";
  let savedPassword = "123456";

  let inputUserName = "Foysal";
  let inputPassword = "123456";

  if (saveUserName === inputUserName && savedPassword === inputPassword) {
    console.log("Login Successful");
  } else {
    console.log("Invalid Username or Password");
  }
}

{
  //   22. Electricity Bill Calculator তৈরি করো:
  // - 0–100 Units = 5 Taka per unit
  // - 101–200 Units = 7 Taka per unit
  // - Above 200 Units = 10 Taka per unit

  let units = 240;
  if (units <= 100) {
    console.log("Per unit price 5 Taka");
  } else if (units <= 200) {
    console.log("Per unit price 7 Taka");
  } else {
    console.log("Per unit price 10 Taka");
  }
}

{
  //   23. একটি Shopping Discount System তৈরি করো:
  // - 5000 বা তার বেশি = 20% Discount
  // - 3000 বা তার বেশি = 10% Discount
  // - 1000 বা তার বেশি = 5% Discount
  // - Below 1000 = No Discount

  let amount = 3000;
  let discountPrice = 0;
  if (amount >= 500) {
    discountPrice = 20;
  } else if (amount >= 3000) {
    discountPrice = 10;
  } else if (amount >= 1000) {
    discountPrice = 5;
  } else {
    discountPrice = 0;
  }
  let discountAmount = (amount * discountPrice) / 100;
  let finalAmount = amount - discountAmount;
  console.log(finalAmount);
}

// PRACTICE*************
let isRaining = true;
if (isRaining) {
  console.log("ছাতা নাও");
}

{
  let age = 10;
  if (age >= 18) {
    console.log("আপনি ভোট দিতে পারবেন");
  } else {
    console.log("আপনি ভোট দিতে পারবেন না");
  }
}

{
  let marks = 51;
  if (marks >= 80) {
    console.log("গ্রেড: A+");
  } else if (marks >= 70) {
    console.log("গ্রেড: A");
  } else if (marks >= 60) {
    console.log("গ্রেড: A-");
  } else if (marks >= 50) {
    console.log("গ্রেড: B");
  } else if (marks >= 40) {
    console.log("গ্রেড: C");
  } else {
    console.log("গ্রেড: F");
  }
}

let username = "";
if (username) {
  console.log("স্বাগতম, " + username);
} else {
  console.log("নাম দেওয়া হয়নি");
}

const isLoggedIn = false;
const isAdmin = false;

if (isLoggedIn && isAdmin) {
  console.log("অ্যাডমিন প্যানেল");
} else if (isLoggedIn || isAdmin) {
  console.log("সাধারণ ড্যাশবোর্ড");
} else {
  console.log("আগে লগইন করুন");
}

{
  const agE = 20;
  const hasTicket = false;
  if (agE >= 18) {
    console.log("বয়স ঠিক আছে");
  }
  if (hasTicket) {
    console.log("প্রবেশ করুন");
  } else {
    console.log("টিকিট নেই\n");
  }
}

let hasTicket = true;
const agE = 15;
if (agE >= 18) {
  console.log("বয়স ঠিক আছে");
}
if (hasTicket) {
  console.log("প্রবেশ করুন");
} else {
  console.log("টিকিট নেই");
}

const totalFare = 480;
let wallet = 1000;
const isAdult = true;

// const canBook = wallet >= totalFare && isAdult;
// if (canBook) {
//   wallet -= totalFare;
//   console.log("You can books and remain belence is :- " + wallet);
// } else {
//   console.log("You can Not book");
// }

if (wallet >= totalFare && isAdult) {
  wallet -= totalFare;
  console.log("You can book and your new belence is " + wallet);
} else {
  console.log("You can not Book");
}

//number = 7 নিয়ে "ধনাত্মক", "ঋণাত্মক" বা "শূন্য" প্রিন্ট করো (if, else if, else দিয়ে)।
{
  let number = 7;
  if (number > 0) {
    console.log("ধনাত্মক");
  } else if (number < 0) {
    console.log("ঋণাত্মক");
  } else {
    console.log("zero");
  }
}

let n = 14;
if (n % 2 === 0) {
  console.log("জোড় ");
} else {
  console.log("বিজোড় ");
}

const temp = 15;
if (temp >= 35) {
  console.log("খুব গরম");
} else if (temp >= 25) {
  console.log("স্বাভাবিক");
} else if (temp >= 15) {
  console.log("ঠান্ডা");
} else {
  console.log("খুব ঠান্ডা");
}

let balance = 500;
let withdraw = 200;
if (withdraw <= balance) {
  withdraw -= balance;
  console.log("টাকা তোলা সফল হয়েছে! নতুন ব্যালেন্স: " + balance);
} else {
  console.log("ব্যালেন্স কম");
}

let savedPassword = "js123";
let inputPassword = "js123";
if (savedPassword === inputPassword) {
  console.log("লগইন সফল");
} else {
  console.log("ভুল পাসওয়ার্ড");
}

{
  let age = 20;
  if (age >= 18) {
    console.log("Adult");
  }
}

const enterdPin = "1111";
const correctPin = "12345";
if (enterdPin === correctPin) {
  console.log("সঠিক পিন: মেনু খুলছে");
} else {
  console.log("ভুল পিন: আবার চেষ্টা করুন");
}

const isLoddedIn = true;
const age1 = 25;
const hasTicket1 = true;
const city = "Dhaka";
if (isLoddedIn) {
  console.log("Welcome");
}

if (age1 >= 18 && hasTicket) {
  console.log("প্রবেশ করুন");
}
if (city === "Dhaka" || city === "চট্টগ্রাম") {
  console.log("বড় শহর");
}

if (isLoddedIn) {
  console.log("আগে লগইন করো");
}
if (age1 >= 18 && age1 <= 60) {
  console.log("কর্মক্ষম বয়স");
}

const age2 = 25;
hasId = true;
if (age2 >= 18 || !hasId) {
  console.log("প্রবেশ");
} else {
  console.log("প্রবেশ নিষেধ");
}

let x = 5;
if ((x = 5)) {
  console.log("correct");
}
if (x === 10) {
  console.log("ture ans");
} else {
  console.log("flase ans");
}
const userName1 = "";
if (userName1) {
  console.log("নাম আছে:");
} else {
  console.log("নাম দেওয়া হয়নি");
}

let userName = " ";
if (userName) {
  console.log("নাম দেওয়া");
} else {
  console.log("নাম দেওয়া হয়নি");
}

const raw = "    ";
const name = raw.trim();
if (name) {
  console.log("নাম খালি রাখা যাবে না");
}

const ageInnput = "abc";
const ageNum = Number(ageInnput);
console.log(typeof ageNum);

let number1 = 55;
if (number1 % 5 === 0 && number1 % 11 === 0) {
  console.log("বিভাজ্য");
} else {
  console.log("বিভাজ্য নয়");
}
{
  let age = 11;
  if (age >= 18) {
    console.log("You can vote");
  } else {
    console.log("You can not vote");
  }
}
// 11. একটি Character Vowel নাকি Consonant বের করো।
{
  let ch = "c";
  let vowel = ch.toLocaleLowerCase();
  if (
    vowel === "a" ||
    vowel === "e" ||
    vowel === "i" ||
    vowel === "o" ||
    vowel === "u"
  ) {
    console.log("Character Vowel");
  } else {
    console.log("Consonant");
  }
}

{
  let age = 10;
  let voter = age >= 18 ? "You can vote" : "You cannot vote";
  console.log(voter);
}

{
  let number = 1;
  let result = number > 0 ? "Positive Number" : "Negative Number";
  console.log(result);
}
