//object  thsi. is used in current(scope) contetx
//this gives the current context of object it is present in also updated after it is called (works only inside the/a scope)
const user ={
    userNam: "kush",
    price: 255,

    welcomMsg: function(){
        console.log(`welcome ${this.userNam}`);
        console.log(this); //prints the entire object
    }
}

user.welcomMsg();
user.userNam =" notMe";
user.welcomMsg() // gives the updated user name not me
console.log(this); //{}-> gives object empty as no global object is created yet


//trying this inside function {not possible- aka undefined}
function tryMe(){
    let Nam= "kush";
    console.log(this.Nam);// gives undefined as (.this) it is not accessable in functiob
} 
tryMe()


/* normal function using variable
const me= function(){
    let Nam= "kush";
    console.log(this.Nam);
}
me();
*/


//arrow function
const me = () => {
    let Nam= "kush";
    console.log(this); // gives us empty object{} still not able to access
}
me()

//arrow function with paramenters
const add =(num1, num2) => {
    return num1+num2;
}
console.log(add(3,8));


//impleciet return arrow function (no need to use return)
/* const add1 =(num1, num2) => num1+num2; */
const add1 =(num1, num2) => (num1+num2) // no need of return as we r using () in writing
console.log(add(3,8));