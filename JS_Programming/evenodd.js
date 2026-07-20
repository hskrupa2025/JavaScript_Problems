// let num = 14
// let flag = (num % 2 == 0) ? "even num" : "odd num";
// console.log(flag) 


//if else if ladder 
// let marks = 85
// if (marks >= 85 && marks <= 100) {
//     console.log("Distiniction")
// }
// else if (marks >= 65 && marks <= 84) {
//     console.log("first class")
// } else if (marks >= 55 && marks <= 64) {
//     console.log("Second class")
// } else if (marks >= 35 && marks <= 54) {
//     console.log("third class")
// } else {
//     console.log("better luck next time !!!")
// }
// console.log("results has been displayed!")

// convert it into a ternary operator

// let marks = 85
// let res = (marks >= 65 && marks <= 84) ? "Distinction" :
//     (marks >= 65 && marks <= 84) ? "first class" :
//         (marks >= 55 && marks <= 64) ? "second class" :
//             (marks >= 35 && marks <= 54) ? "third class" :
//                 "Better luck next time!!"
// console.log(res)
// console.log("results has been displayed!! ")

//switch case :

let dayNum = 1, dayName;
switch (dayNum) {

    case 1: dayName = "mon";
        break;
    case 2: dayName = "tue";
        break;
    case 3: dayName = "wed";
        break;
    case 4: dayName = "thu";
        break;
    case 5: dayName = "fri";
        break;
    case 6: dayName = "sat";
        break;
    case 7: dayName = "sun";
        break;
    default:
        console.log("invalid week days")


}
console.log(dayName)