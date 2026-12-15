let x = 3.14;
let y = 3;
console.log(x + y);

let a = 0.2 + 0.1;
console.log(a);

{
  let x = (0.2 * 10 + 0.1 * 10) / 10;
  console.log(x);
}

{
  let x = 10;
  let y = 20;
  console.log("The result is: " + (x + y));
}

{
  let x = 10;
  let y = 20;
  let z = "30";
  let result = x + y + z;
  console.log(result);
}

{
  let a = 100 / "10";
  console.log(a);
}
{
  let a = 100 / "apple";
  console.log(a);
}

{
  let x = NaN;
  let y = 5;
  let z = x + y;
  console.log(z);
}
{
  let x = NaN;
  let y = "5";
  let z = x + y;
  console.log(z);
}

{
  let x = new Number(500);
  let y = new Number(500);
  console.log(x === y);
  console.log(x === y);
}

{
  let x = "123";
  x = Number(x);
  console.log(typeof x);
}

{
  let x = 123;
  x = String(x);
  console.log(typeof x);
}
{
  let x = 123 + 2;
  x = x.toString();
  console.log(typeof x);
  console.log(x);
}

{
  let x = 123.4562;
  console.log(typeof x);
  let text = x.toFixed(2);
  console.log(text);
  console.log(typeof text);
}
{
  let x = 123.4562;
  console.log(typeof x);
  let text = x.toPrecision();
  console.log(typeof text);
}

{
  let a = 12.45633;
  let b = 2.678543;
  a = Number(a.toFixed(2));
  console.log(a);
  b = Number(b.toFixed(2));
  console.log(b);
  console.log(a + b);
}

{
  let a = 12.45633;
  let b = 2.678543;
  a = Number(a.toFixed(2));
  b = Number(b.toFixed(2));
  console.log(a + b);
}

{
  let a = 12.45633;
  let b = 2.678543;
  let sum = a + b;
  console.log(sum.toFixed(2));
}
{
  let a = 12.45633;
  let b = 2.678543;
  let sum = a + b;
  console.log(sum.toPrecision(4));
}

{
  let a = true;
  let b = false;
  console.log(Number(a));
  console.log(Number(b));

  console.log(Number("10"));
  console.log(Number(" 10 "));
  console.log(Number("10, "));
  console.log(Number("10 33"));
  console.log(Number("10 -33"));
  console.log(Number("Foysal"));
}

{
  let x = new Date("1970-01-01");
  x = Number(x);
  console.log(x);
}
