let scor=50;
console.log(typeof(scor));// number

scor="55";
console.log(typeof(scor));// string

scor="55ab";
let inNum= Number(scor);
console.log(typeof(inNum));//number
console.log(inNum);// NaN

/*usually after convertion of 
null-> 0
undefined-> NaN
*/
let check= "kushal";
let bCheck= Boolean(check);
console.log(bCheck); //true

let num= 68;
let sNum= String(num); // converting number into string
console.log(sNum);   //string but shows as number
console.log(typeof(sNum));  //string