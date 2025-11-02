// maps function does all the required condition and sends output to new variable

const myNum=[1,2,3,4,5,6,7,8,9,10];
//const newNum= myNum.map((num)=> num+10);
// console.log(newNum);


//channing
//const newNum= myNum.map().map()
const newNum= myNum
                .map((num)=> num *10)
                .map((num)=> num +1)  // take the updated values of previour map function
                .filter((num)=> num >= 20)

console.log(newNum);