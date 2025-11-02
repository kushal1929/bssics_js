//memory Types  -> Stack and Heap
// Stack(primitive), Heap (Non-Primitive)
//stack- gives a copy                    heap- gives reference/orignal changes

//stack
let name="me";
let name2=name;
console.log(name2) //prints name
name2= "not me";
console.log(name2) // printes updated
console.log(name) //still has the same na- me

//heap
//object creating
let userOne={
    email: "me@gmail.com",
    num: 1234,
}// creates a fixed data where ever u change orignal will change

let userTwo= userOne;

userTwo.email= "notme@gmail.com";
console.log(userOne.email) // prints the updated mail though have taken from first object




//------------------------------------------------------------------------------------------------------

/* primitive- string, number, boolean, null, undefined, symobl, BigInt
 
* Reference (non-primitive)- Array, Objects, Functions

 */

const id= Symbol('112');
const nId= Symbol('112');
console.log(id === nId); //false- though same vales inside the output is uniques used when need to use same component in different name with same kind of value

//array
const heros = ["me, you , them"];

//object
let myObj= {
    name: "kush",
    age: 23,
}

//function
const myFunction = function (){
    console.log("hello");
}


console.log(typeof (myFunction));  //gives the value of the variable 

// https://262.ecma-international.orgs/5.1/#sec-11.4.3
