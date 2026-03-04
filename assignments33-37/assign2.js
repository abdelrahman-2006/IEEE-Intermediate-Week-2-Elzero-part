let num1 = 9;
let str = "9";
let str2 = "20";

// Output
num1 == str ? console.log("{num1} Is The Same Value As {str}") : null;
( num1 == str ) && (typeof num != typeof str) ? console.log(`${num1} Is The Same Value As ${str} But Not The Same Type`) : null;
( num1 != str2 ) && ( typeof num != typeof str2 ) ? console.log(`${num1} Is Not The Same Value Or The Same Type As ${str2}`) : null;
( str != str2 ) && ( typeof str === typeof str2 ) ? console.log(`${str} Is The Same Type As ${str2} But Not The Same Value`) : null;
