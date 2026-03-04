let start = 1;
let end = 6;
let breaker = 2;
let i = start;
let j = start;
while (i <= end) {
    console.log(i);

    j = start


    while (j <= breaker) {
        console.log("-- " + (breaker * j))
        j++;
    }
    i++;
}