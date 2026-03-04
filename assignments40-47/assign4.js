let needle = "JS";
let haystack = ["PHP", "JS", "Python"];

if (haystack.includes(needle)) {
    console.log("Found")
}
if (haystack.indexOf(needle)>=0) {
    console.log("Found")
}
if (haystack.lastIndexOf(needle)>=0) {
    console.log("Found")
}