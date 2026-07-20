// even odd using ternary operator

// let n = 13
// let res = (n % 2 == 0) ? "even number" : "odd number";
// console.log(res)

//excuted 

// marks example

let marks = 89
let store = (marks >= 85 && marks <= 100) ? "distinction" :
    (marks >= 60 && marks <= 84) ? "first class" :
        (marks >= 55 && marks <= 59) ? "second class" :
            (marks <= 35 && marks >= 45) ? "third class" :
                "better luck next time!!"

console.log(store)
console.log("results has been displayed!!")

//executed



// Using the ternary operator
let price = 10;
let isMember = false;  //true o/p is 8 discount applied
let discount = isMember ? 0.2 : 0;
let total = 10 - (price * discount)
console.log(total)// 10 not appllied
console.log(discount) //0.2

