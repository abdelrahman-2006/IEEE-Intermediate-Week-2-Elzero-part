let start = 0;
let mix = [1, 2, 3, "A", "B", "C", 4];

for (elem of mix) {
    if(elem == mix[start]) continue;
    if(isNaN(elem)) continue;
    console.log(elem);
}