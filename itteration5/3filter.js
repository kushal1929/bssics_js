//const mArr = ["me", "you", "us", "we"];
const numArr=[1,2,3,4,5,6,7,8,9,10];
const newNum= numArr.filter((num)=> (num > 4))

/* const newNum = numArr.filter((num)=> {
    return num > 4
})
should and must use return when we use {} or else gives an empty array
*/


/* same filter without usinig .filter insted we can use for each -> same output
const newNums= []

myNums.forEach(num => {
    if (num > 4) {
        newNums.push(num)        
    }    
});
*/
console.log(newNum); //filters and gives all the numbers above 4


//filter
const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
  ];
  let userCho= books.filter((bk)=> bk.genre === 'Fiction');
  console.log(userCho);


  userCho = books.filter((bk)=> {
    return bk.publish >= 1995 && bk.genre === 'History'
});
  console.log(userCho)

  