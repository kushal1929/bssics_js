// string concant in output 
let name= "kush";
let repo= 5;

//console.log(name+repo+"value"); // prints wil all combined

//alternative to + for concat
console.log(`hello i am ${name} and i have ${repo} repo`);


// to write sting as object  try it on chrome console
const gameNam = new String('kush-bn-me');
console.log(gameNam); //console output 
console.log(gameNam[0]);   // 0th position of kush-> k

// some of functions used on the object  
console.log(gameNam.length);
console.log(gameNam.toUpperCase());
console.log(gameNam.charAt(2));
console.log(gameNam.indexOf('k'));

const newStr = gameNam.substring(0,4); //from 0th to 3rd position character sub string is given
console.log(newStr);

const str1= gameNam.slice(3, 5); //from 3 to 5 character are given out
console.log(str1);

//.trim() used to remove spaces only

const url= "https://kushal1929.netlify/newme";
console.log(url.replace('newme', 'welcome')); // replaces the 'newme' at 'welcome' position

console.log(url.includes("me")); // checks if the mentioned workd or anything is there true or false

console.log(gameNam.split('-')); //splits the string or sentence with the given target




