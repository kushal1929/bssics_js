//singletone-> unique only one instance
// Object.create

const mySy= Symbol("key1");
// objects literals
const user= {
    name: "kush",
    "full Name": "kushal",  //can not use "." operatore to access as it has space in between
    age: 18,
    [mySy]: "mykey1",
    location: "india",
    email: "kush@gmail",
    log: false,
    lastLog: ["Wedn", "Thrus"]
}

//how to access object
console.log(user.email);
console.log(user["age"]);  //should use " " inside [] as it considers it as a string in backend
console.log(user["full Name"]);
console.log(user.mySy);  //for -> mySy: "mykey1" gives output as string
console.log(user[mySy]); // refers to symbol when declared lik -> [mySy]: "mykey1"

user.email ="me@mail.com"; //over writing the object value of mail
//Object.freeze(user);                               // freezes the object and we would not be abe to change the values in it
user.email = "notme@mail.com"; //will not be changed as have already freezed the email
console.log(user);


//function calling
user.greet = function(){
    console.log("hello JS user");
}
console.log(user.greet()); //prints function message with object

user.greet2 = function(){
    console.log(`hello JS user ${this.name}`); // this. is used to pull the object 
}
console.log(user.greet2()); //prints function message with object
