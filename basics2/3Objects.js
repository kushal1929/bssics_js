//singletone object
//const TinUser = new Object()


const tinUser= {}; //non singletone object
tinUser.id="12nw";
tinUser.name ="kush";
tinUser.isLog = false

console.log(tinUser);


// nested objects are formed
const rUser = {
    email: "me@mail.com",
    fullName: {
        userNam: {
            firstNam: "kush",
            lastNam:"bn",

        }
    }
}

console.log(rUser.fullName.userNam.firstNam); //nested object output can give how much ever dots required kush
console.log(rUser.fullName?.userNam.firstNam);  // can use '?' to check if it is present or not

const obj1= {1:"a", 2:"b"};
const obj2= {3:"a", 4:"b"};

//const resObj = Object.assign({}, obj1, obj2);  // {}-> target where it will be stored here, -> obj1 and obj2 & many more can be stored is stored together

const resObj = {...obj1, ...obj2,};  //using "..."-> spread operator acts same as to store 2 or more objects/arr into single variable
console.log(resObj); //gives entire object as a single string


//used to databse value alte or check -> usually gets in array format
const use =[
    {
        id: 1,
        email: "me@mail.com",
    },
    {
        id: 2,
        email: "me2@mail.com",
    },
    {
        id: 3,
        email: "me3@mail.com",
    },
    {
        id: 4,
        email: "me4@mail.com",
    },
]

use[1].email
console.log(tinUser); // -> {id: '12nw', name: 'kush', isLog: false}

console.log(Object.keys(tinUser)); //gives an array of all data type of all data keys in tinUser-> can be used to loop and all
console.log(Object.values(tinUser)); // gives array of all values assigined of the keys
console.log(Object.entries(tinUser)); //convertes each key value to array each key/variable is given as seperate array

console.log(tinUser.hasOwnProperty('isLog')); // checks if the propery 'isLog' present in the "tinUser" gives boolean o/p



//destructing object
const course ={
    courNam: "js",
    price: "9",
    courInst: "kush",
}


// course.courNam // to use the object or variable
//destruct the object
const{courInst: meI} = course  // alternative for name to assigne to another variable
console.log(meI); // gives same output as courNam


/*JSON
json formater-> website helps in understaning the apis data
apis -> apis r values in backend to be represented in frontend
 JSON format is as below {}-> object format []-> array format
{
     "name": "kush",
     "courNam": "Js",
     "price": "free"
 } */






// in React={}
// const navBar = ({compny}) => {

// }
// navBar(compny = "me")