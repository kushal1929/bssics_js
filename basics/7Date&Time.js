let da= new Date();
console.log(da);
console.log(da.toString());
console.log(da.toDateString());
console.log(da.toLocaleString()); // device time and date
console.log(typeof da); // date type is object

//let ownDa = new Date(2023, 0, 23); // month starts from 0 as jan
let ownDa = new Date("01-14-2023");//imdian style mm-dd-yyyy
console.log(ownDa.toDateString()); // prints custome date of 23rd of 2023

let timeStamp = Date.now()
console.log(timeStamp); // gives millisecind time value 

console.log(ownDa.getTime()); // gives time in millisecond for that date

console.log(Math.round(Date.now()/1000)); // gives time in seconds rounded off

//custmize dates
newDate.toLocaleString('default', {
    weekday: "long",
});