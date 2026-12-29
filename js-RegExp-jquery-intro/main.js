// {
//   let text = "Hello World";
//   let cheak = /world/i;
//   console.log(cheak.test(text));
// }

// {
//   let a = "Hello world bangla desh is my country its beautifull";
//   let b = /bangla/;
//   console.log(b.test(a));
// }

// {
//   let num = "abc";
//   let chek = /a.c/;
//   let cheak = /^b/;
//   console.log(chek.test(num));
//   console.log(cheak.test(num));
// }
// {
//   let num = " Banglades Hello";
//   let chek = /$Hello/;
//   console.log(chek.test(num));
// }
// {
//   let num = " Banglades Hello";
//   let chek = /Hello$/;
//   console.log(chek.test(num));
// }
// {
//   let num = " abcdefghig";
//   let chek = /Hello$/;
//   console.log(chek.test(num));
// }

// {
//   let chek = /\d{2,5}/;
//   console.log(chek.test("1a2a3a12"));
// }

// {
//   let text = "Hello World";
//   let cheak = /Hello/gi;
//   console.log(cheak.test(text));
// }

{
  let num = "12";
  let cheak = /^[0-9]+$/;
  console.log(cheak.test(num));
}
{
  let text = "Welcome Js";
  let rep = text.replace(/Js/, "css");
  console.log(rep);
}
{
  let name = "Foysal Ahmed";
  let cngName = name.replace(/Foysal/, "Akash");
  console.log(cngName);
}
{
  let country = "India";
  let cngCountry = country.replace(/India/, "Bangladesh");
  console.log(cngCountry);
}
{
  let country = "BanglaDesh, India";
  console.log(country.search(/India/));
}
{
  let num = "1234567";
  console.log(num.search(/7/));
}

{
  let cheak = /^\d{3,}$/;
  console.log(cheak.test(34));
}

{
  let cheak = "My age is 12 My borther age is 13";
  console.log(cheak.match(/\d+/g));
}
{
  let cheak = "My age is 12 My borther age is 13";
  console.log(cheak.match(/\d+/g).map(Number));
}
{
  let cheak = "123456 hello Bangladesh 12 3";
  console.log(cheak.match(/\d+/g));
}
{
  let email = "itsfoysal@yahoo.com";
  let cheak = /^[\s@]$/;
}
{
  const text = "I am learning javaScript";
  const pattern = /javaScript/;
  console.log(pattern.test(text));
}

{
  const text = "HELLO WORLD";
  const pattern = /hello/i;
  console.log(pattern.test(text));
}
{
  const mobile = "aaa011111";
  const pattern = /^\d+$/;
  console.log(pattern.test(mobile));
}

{
  const mobile = "01804239120";
  const pattern = /^01[3-9]\d{8}$/;
  console.log(pattern.test(mobile));
}

{
  let mobile = "9665004853218";
  let pattern = /^9665[0-9]\d{8}$/;
  console.log(pattern.test(mobile));
}
{
  let email = "itsfoysal@yahoo.com";
  let pattern = /^[^\s@]+@[^\s@]+$/;
  console.log(pattern.test(email));
}
{
  let email = "itsfoysal@yahoo.com";
  let pattern = /^[^\s@]+@[^\s@]$/;
  console.log(pattern.test(email));
}
{
  let email = "itsfoysal@yahoo.com";
  let pattern = /^[^\s@]@[^\s@]+$/;
  console.log(pattern.test(email));
}

{
  let email = "itsfoysal@yahoo.com";
  let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  console.log(pattern.test(email));
}

{
  let email = "mdskyc@gmail.com";
  let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  console.log(pattern.test(email));
}

{
  let pass = "Foysa#@l123";
  let pattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[!@$%&?%])[A-Za-z\d@$!%?#&]{8,}$/;
  console.log(pattern.test(pass));
}

{
  let pass = "Foysal@1994";
  let pattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]/;
  console.log(pattern.test(pass));
}

{
  let email = "itsfoys#*al187@yahoo.com";
  let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  console.log(pattern.test(email));
}
{
  let pass = "Akash@1234";
  let pattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[!@#$%&*])[A-Za-z\d!@#$%&]{8,}$/;
  console.log(pattern.test(pass));
}
