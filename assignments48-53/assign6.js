let start = 0;
let swappedName = "elZerO";
let result =[];
for (elem of swappedName.split('')) {
    if(elem.toLowerCase() == elem) {
        result.push(elem.toUpperCase());
        continue;
    }

    result.push(elem.toLowerCase());
} 
console.log(result.join(''))