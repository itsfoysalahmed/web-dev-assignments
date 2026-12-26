//1. ১ থেকে ১০ পর্যন্ত সংখ্যা Print করো।

{
  // for loops
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}

// while loops
{
  let i = 1;
  while (i <= 10) {
    console.log(i);
    i++;
  }
}

// 2.১০ থেকে ১ পর্যন্ত Reverse Print করো।

// for loops

for (let i = 10; i >= 1; i--) {
  console.log(i);
}

//while loops
let i = 10;
while (i >= 1) {
  console.log(i);
  i--;
}

{
  // 3.১ থেকে ২০ পর্যন্ত জোড় সংখ্যা Print করো।
  for (let i = 0; i <= 20; i += 2) {
    console.log(i);
  }
}

{
  // 4.১ থেকে ২০ পর্যন্ত বিজোড় সংখ্যা Print করো।
  for (let i = 1; i <= 20; i += 2) {
    console.log(i);
  }
}
console.log("end");



{
  // 6.১ থেকে ১০ পর্যন্ত সংখ্যার যোগফল বের করো।

  let sum = 0;
  for (let i = 1; i <= 10; i++) {
    sum = sum + i;
  }
  console.log(sum)
}


{
// 7.১ থেকে ১০ পর্যন্ত সংখ্যার গুণফল বের করো।

let sum =1;
for(let i = 1; i<=10; i++){
    sum = sum * i;
}
console.log(sum)

}