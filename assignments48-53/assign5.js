let friends = ["Ahmed", "Sayed", "Eman", "Mahmoud", "Ameer", "Osama", "Sameh"];
let letter = "a";
let counter = letter.length;
for(elem of friends) {
    if(!elem.includes(letter)) continue;

    console.log(`${counter} => ${elem}`);
    counter++;
}