// myArr.push(num) -> pushed the num
//myArr.pop() -> pops/removes the last element in array
//myArr.shify() -> removes the first elementy in array
//myArr.includes(num); -> gives a boolean output(true/false) check if num exists in arr


// const newArr = myArr.join() // joins and converts to string
// console.log(myArr);

// .slice(1,3)  -> gives the o/p from 1th and 2th element and 3rd element is not included (orignal arr stays intact)
// .splice(1,3)  -> manuplates the orignale arry gives out from 1 to 3 & left over is found in orignal arr


const mHero =["thor", "iron", "spider"];
const dc =["batman", "super", "flash"];

console.log(mHero.push(dc)); //prints array inside array dc gets converted to single element

const allHe = mHero.concat(dc);
console.log(allHe); //prints the array after combing all the elements into one variable (applicable only for 2 arr elements)

const newHer= [...mHero, ...dc];
console.log(newHer);  // prints all array elements combined into single -> works for multiple arrays {spread operater}

const complexArr= [1,2,3,[4,5,6],7,[8,[9,0]]];
const simple= complexArr.flat(Infinity); // sorts the array and array within the array
console.log(simple); // prints all array sub array into single array



console.log(Array.isArray("Kush"));// gives boolean if it is arr or not
console.log(Array.from("Kush")); // converts givesnt string or objects or anything into array
console.log(Array.from({name:"kush"})) // gives empty -> so we need to specify which part should we convert

let s1=100, s2=200, s3=200;
console.log(Array.of(s1,s2,s3)); // .of converts all set of array into single array
