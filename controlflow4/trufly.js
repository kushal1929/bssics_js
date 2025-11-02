//falsy values which u give inside if without any condition so that if automatically checks/consider true/false
// false-> 0 , -0, BigInit 0n, "", null, undefined, NaN


//truthy value
//true -> "0", 'false', " ", [], {}, function(){}
const userEmail= "me@mail.com";


if(userEmail.length ===0){
    console.log("arr is empty");
}

const emptyObj ={}
if(Object.keys(emptyObj).length === 0){
    console.log(`object is empty`); // checks object is empty or not
}


//nullish coalescing operator (??): null undefined
//if we get 2 outputs including null it automaticlly removes null or undefined and gives use the next valuse present after it

let val1;
val1 = 5 ?? 10 //5
val1 = null ?? 10 //10
val1 = undefined ?? 15 // 15
val1 = null ?? 10 ?? 20 //10 -> first valuse we get after null(if it is present)

console.log(val1)



//Terniary Operator
condition ? true : false