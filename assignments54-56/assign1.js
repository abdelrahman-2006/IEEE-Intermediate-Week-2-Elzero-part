let friends = ["Ahmed", "Sayed", "Ali", 1, 2, "Mahmoud", "Amany"];
let index = 0;
let counter = 0;
index++;
while (counter < friends.length) {
    if (friends[counter][+false] == friends[+false][+false] || !isNaN(friends[counter])) {
        counter++
        continue;
    }

    console.log(`${index} => ${friends[counter]}`);
    index++;
    counter++;
} 