// Automorphic Number:

let prompt = require("prompt-sync")();
let num = Number(prompt("enter a number"));
let rem, flag = true, square = num * num;
while (num > 0) {
    rem = square % 10;  //reading the digits from right to left
    if ((num % 10) != rem) //compare the num%10 value with rem
    {
        flag = false;
        break;
    }
    num = Math.floor(num / 10); //to get the integer values we use the math.floor for conversion
    square = Math.floor(square / 10)
}

if (flag == true) {
    console.log("Automorphic Number!")
} else {
    console.log("Not an Automorphic Number!")
}



