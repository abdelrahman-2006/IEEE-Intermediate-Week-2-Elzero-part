let myFriends = ["Ahmed", "Elham", "Osama", "Gamal"];
let num = 3;

myFriends.shift()
console.log(myFriends); // ["Ahmed", "Elham", "Osama"];
myFriends = ["Ahmed", "Elham", "Osama", "Gamal"];
console.log(myFriends.splice(num%num,num)); // ["Ahmed", "Elham", "Osama"];