let prompt = require("prompt-sync")();
let num = Number(prompt("enter a number"));
let rem, square = num * num, flag = true;
while (num > 0) {
    rem = num % 10;
    if ((num % 10) != rem) {
        flag = false;
        break;
    }
    num = Math.floor(num / 10);
    square = Math.floor(square / 10)
}

if (flag == true) {
    console.log("amn");
} else {
    console.log("namn");
}


