let prompt = require("prompt-sync")();
let n = Number(prompt("enter a number:"));
let square = n * n, rem, sum = 0;
while (square > 0) {
    rem = square % 10;
    sum = sum + rem;
    square = Math.floor(square / 10);
}
if (sum == n) {
    console.log("Neon Number!")
} else {
    console.log("not a neon number!")
}
