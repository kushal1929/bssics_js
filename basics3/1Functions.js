// functions-> code fitted into package which can be used anywhere (portable)

function newFun(){
    console.log("K");
    console.log("u");
    console.log("s");
    console.log("h");
}
newFun() // call functions

// newFun() // call functions

// function addNum(num1, num2){    //num1, num2-> these are called parameters                 
//     console.log(num1+num2);
// }

function addNum(num1, num2){    //num1, num2-> these are called parameters                 
    //let res= num1+ num2;    return res
    return num1+num2;
    console.log("kush"); // will not print as it is after return
}

let res = addNum(3,4); //should pass arguments(paraments r called for function)     if you give a string insted of number just concats and gives the O/P
console.log("result: ", res);


//mentioning the output/ console.log is very important
function login(useNam){
    return `${useNam} logged in`
}
console.log(login("kush"));
console.log(login("")); //if  no argument is pasted then a it is a string gives undefined


//below is solution for non arguments passed value
function login(useNam){
    if(!useNam){  //useNam === undefined
        console.log("enter user name");
        return
    }
    return `${useNam} logged in`
}
console.log(login());

// '...' -> can be used as spread and rest opperator depends on use case
function calCartPri(...num1){   //'...' -> rest operator  passes all the valuse/arguments
    return num1
}
console.log(calCartPri(200,400,500)); // gives all output in form of array


function calCartPri(val1, val2, ...num1){   //'...' -> rest operator  passes all the valuse/arguments
    return num1
}
console.log(calCartPri(200,400,500)); //output is only 500 as rest 2 are allocated to vale 1&2

//object & function using together -----------------------------------------------------------------------------------------------
const user ={
    userNam:"kush",
    price: 299,
}

function callObj(anyObj){
    console.log(`${anyObj.userNam} is bying a item worth ${anyObj.price}`);
}
callObj(user); //must and should call the function after creation or else no O/P will be given


//array tpyes pssing into function
const newArr =[100, 300, 400, 5000];

function arrFun(gotArr){
    return gotArr[2];
}

console.log(arrFun(newArr)); // gives output of array element at 2nd index