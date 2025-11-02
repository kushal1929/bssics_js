// accumulator -> emplty/initial value storage
// currentvalue -> the values

// check the accumulate(add) the series of values
const myNums =[1,2,3];


// usage of normal function values 
const myTotal = myNums.reduce(function (acc, currVal) {
    console.log(`acc-${acc} and currVal- ${currVal}`);
    return acc + currVal
},0)
console.log(myTotal);


// same working of reduce using arrow function
const total = myNums.reduce((acc, currVal)=> acc+currVal,0);
console.log(total);

const shopCart= [
    {
        itemNam: "Js Course",
        price: 900,
    },
    {
        itemNam: "python Course",
        price: 1100,
    },
    {
        itemNam: "java Course",
        price: 1000,
    },
    {
        itemNam: "DSA Course",
        price: 500,
    },
    {
        itemNam: "Dev Course",
        price: 9000,
    },
]

const cartTotal= shopCart.reduce((acc, item)=> acc+item.price, 0);
console.log(`total course prices is - ${cartTotal}`);