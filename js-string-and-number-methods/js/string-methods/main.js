let text = `Hello world`;
console.log(text);
let text2 = `He's often called "jhonny"`;
console.log(text2);

let text3 = ` The quick brown over the laxy dog`;
console.log(typeof text3);

let firstName = "Foysal";
let lastName = "Ahmed";
console.log(`My Name first Name is ${firstName} My last Name is ${lastName}`);

let price = 10;
let vat = 0.25555;
let total = `Total: ${price * (1 + vat).toFixed(4)}`;
console.log(total);

let a = "Foysal";
console.log(a.at(-0));
a = "Foysal";
console.log(a.at(0));

let b = "Foysal ahmed";
console.log(b.charAt(2));
console.log(b.charCodeAt(2));
console.log(b.codePointAt(1));
console.log(b.length);
console.log(b.at(-1));
console.log(b.indexOf("d"));

console.log(b.includes("ahmed"));

let c = "My name is Foysal Foysal Ahmed";
console.log(c.indexOf("Foysal"));
console.log(c.lastIndexOf("Foysal"));

console.log(c.startsWith("name"));
console.log(c.startsWith("My"));

console.log(c.endsWith("name"));
console.log(b.includes("ahmed"));
console.log(c.includes("is"));
let d = "   hello   a a   ".trim();
console.log(d.trimEnd());
console.log(d.trimStart());
console.log(d.length);

console.log(d.toUpperCase());9
console.log(d.toLowerCase());

console.log(d.includes("hello"));
console.log(d.indexOf());

let e = "bangladesh banglades";
console.log(e.indexOf("n"));
console.log(e.indexOf("b"));
console.log(e.lastIndexOf("banglades"));
console.log(e.indexOf("banglades"));

let f =
  "https://gemini.google.com/u/0/app/c90000c6ddf5a3ac?is_sa=1&is_sa=1&android-min-version=301356232&ios-min-version=322.0&campaign_id=bkws&utm_source=sem&utm_source=google&utm_medium=paid-media&utm_medium=cpc&utm_campaign=bkws&utm_campaign=2024arSA_gemfeb&pt=9008&mt=8&ct=p-growth-sem-bkws&gclsrc=aw.ds&gad_source=1&gad_campaignid=20437330740&gbraid=0AAAAApk5Bhn2N6vEz-HyQRkc64lzOIqxB&pageId=none";
console.log(
  f.startsWith(
    "https://gemini.google.com/u/0/app/c90000c6ddf5a3ac?is_sa=1&is_sa=1&android-min-version=301356232&ios-min-version=322.0&campaign_id=bkws&utm_source=sem&utm_source=google&utm_medium=paid-media&utm_medium=cpc&utm_campaign=bkws&utm_campaign=2024arSA_gemfeb&pt=9008&mt=8&ct=p-growth-sem-bkws&gclsrc=aw.ds&gad_source=1&gad_campaignid=20437330740&gbraid=0AAAAApk5Bhn2N6vEz-HyQRkc64zOIqxB&pageId=none",
  ),
);

// console.log(g.length);
// console.log(g.slice(0, 15));

let g = "Hello Bangladesh";
console.log(g.slice(10));
console.log(g.slice(6, 8));

let h = "Hello, Foysal , Ahmded";
console.log(h.split(","));

let i = "Hello World";
console.log(i.replace("Hello", "Foysal"));
