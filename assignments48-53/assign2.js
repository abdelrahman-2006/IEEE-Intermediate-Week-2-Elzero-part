let start = 10;
let end = 0;
let stop = 3;
let one = start % stop;
for (let i = start; i>=stop; i -= one) {
    if(i == start) {
        console.log(String(i));
        continue;
    }
    console.log(String(end) + i);
}