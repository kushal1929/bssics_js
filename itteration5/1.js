// break & contnue
//break
for (let i = 0; i <=20 ; i++) {
    if(index ==5 ){
        console.log("found 5");
        break;
    }
    console.log(`val of i is ${i}`);    
}

// continue -> to skipp the condition and continue rest
for (let i = 0; i <=20 ; i++) {
    if(index ==5 ){
        console.log("found 5");
        continue;
    }
    console.log(`val of i is ${i}`);    
}


//while loop
let index= 0;
while (index<=10) {
    console.log(`value of index is ${index}`);
    index+=2;    
}


//do while loop
do{
    console.log(`score is ${score}`);
    score++;
}while(score<= 10);





