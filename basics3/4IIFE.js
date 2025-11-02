//Immediately Invoked Function Expression (IIFE)
// this is used when u need to remove global scope pollution and immediatly function is executed


//normal function
function fun(){
    console.log(`DB Connected`);
}
fun()

//IIFE
(function fun(){
    console.log(`DB Connected`);
})();  //have to put ; to terminate the function or else next function will not run



//()() -> first is to define function -> second () used to call

// using arrow function with parameters and arguments
((name)=> {
    console.log(`DB Connected 2 ${name}`);
})("kush");