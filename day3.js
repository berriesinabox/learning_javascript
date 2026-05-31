let score = 33
let score1 = "33"

console.log(typeof score);
console.log(typeof(score1));

let valueInNumber = Number(score1)
console.log(typeof valueInNumber);

let checkScore = "33abc"  // or checkScore=undefined
let valueInNumber1 = Number(checkScore)
console.log(valueInNumber1);

let checkScore1=null
let val = Number(checkScore1)
console.log(val);

let islogged = "shivi"

let boolislogged=Boolean(islogged)
console.log(boolislogged)

let someNumber = 33
let stringNumber = String(someNumber)
console.log(stringNumber)
console.log(typeof stringNumber)


/*
number
string
number
NaN
0
true
33
string
*/
