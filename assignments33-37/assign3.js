let num1 = 10;
let num2 = 30;
let num3 = "30";

// Needed Output
num3 > num1 && typeof num3 !== typeof num1 ? 
console.log(`${num3} Is Larger Than ${num1} And Type string Not The Same Type As number`) : null;
num2 > num1 && typeof num2 === typeof num1 ? 
console.log(`${num3} Is Larger Than ${num2} And Value Is The Same As 30 And Type string Not The Same Type As number`) : null;
num3 > num1 && typeof num3 !== typeof num1 && num3 !== typeof num2 ?
console.log(`${num3} Value And Type Is Not The Same As ${num1} And Type Is Not The Same As ${num2}`) : null;