function factorial(n) {
    let prod = 1;
    while (n > 0) {
        prod = prod * n;
        n = n - 1;

    }
    return prod;
}
const prompt = require("prompt-sync")();
let num = Number(prompt("enter a number"));
let rem, temp = num, strong = 0;
while (num > 0) {
    rem = num % 10
    strong = strong + factorial(rem)
    num = Math.floor(num / 10)
}
if (strong == temp) {
    console.log("strong number!")
} else {
    console.log("not a strong number!")
}
