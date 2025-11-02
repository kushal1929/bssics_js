// these are usually for arr loops
// for of

const arr=[1,2,3,4,5,6,];
for (const num of arr) {
    console.log(num);    
}

const greets = "hell i am good";
for (const i of greets) {
    console.log(`each char is ${i}`);    
}

//maps

const map = new Map() // maps is an object in JS -> holds key value pairs (no duplicates only unique values)
map.set('IN', "India")  
map.set('USA', "united state")  
map.set('UK', "united kindom")
console.log(map);   // gives all the map elements and removes repeated elements

for (const [key, value] of map) {
    console.log(key, ':-', value); //prints seperatly all the elements    
}

// for of can not be used for object



//for in loop
const myObj={
    g1: "NFS",
    g2: "RDR2",
}

for (const key in myObj) {
    console.log(`the ${key} is for ${myObj[key]}`);   
}


// it can also work on arr gives us the key of arr for console.log(key)



//for each loop
const mArr = ["me", "you", "us", "we"];
/*
mArr.forEach(function name(val){   // val is just a variable to get for loop like i in ofor loop
    console.log(val);
})
*/
mArr.forEach((newVal)=> {
    console.log(newVal);
})



//for each in array of objects usually for database
const newArr=[
    {
        langName: "java",
        langFile: "java",
    },
    {
        langName: "python",
        langFile: "py",
    },
    {
        langName: "c++",
        langFile: "cpp",
    },
    {
        langName: "javaScript",
        langFile: "js",
    }
]

//loop these objects

newArr.forEach((item)=>{
    console.log(item.langName);// gives all the langName in newArr
})