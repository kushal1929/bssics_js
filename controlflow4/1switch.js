// switch (key) {
//     case value:
        
//         break;

//     default:
//         break;
// }


//for number check in switch
const month = 2;
switch (month) {
    case 1:
        console.log("jan");
        break;
    case 2:
        console.log("feb");
        break;
    case 3:
        console.log("march");
        break;
    case 4:
        console.log("april");
        break;
    case 5:
        console.log("may");
        break;
    case 6:
        console.log("june");
        break;

    default: console.log(`wrong input`);
        break;
}


//switch for string check
const months= "jan";
switch (months) {
    case "jan":
        console.log("correct");
        break;
    case "feb":
        console.log("after jan");
        break;
    case "march":
        console.log("after feb");
        break;

    default: console.log("wrong months")
        break;
}