const score= 400;
console.log(score);

const balance = new Number(100);
console.log(balance);

console.log(balance.toString().length); //converts the number variable to string and also gives the length=3

console.log(balance.toFixed(2)); //gives the decimal point up to 2 like- 100.00

const val= 23.87432;
console.log(val.toPrecision(4)); // gives presise vale for that many number like 4 numbers in the wntire number 

const money= 10000000
console.log(money.toLocaleString('en-IN')); // gives us coma in the number in indian standards
console.log(typeof(money));








//-----------------------------------------------------------Maths-------------------------------------------------------------------------------
console.log(Math); //gives an object output 
console.log(Math.abs(-4)); // gives absolute like from - to + number
console.log(Math.round(3.56)); // rounds of to whole number {also have .ceil & .floor  higest and lowest number round off accordingly}

console.log(Math.random()); // random number from 1-0
console.log((Math.random()*10) + 1); //gives value above 1 in decimals

const min= 10;
const max = 20;
console.log(Math.floor(Math.random() *(max - min +1)) + min);  // gives output random between 10 & 20