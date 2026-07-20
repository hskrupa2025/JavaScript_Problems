// // convert javascript  object to json string
// // const user = {
// //     name: " krupa",
// //     age: 25, email: "hskrupa@gmail.com",
// //     city: "dheli"
// // };
// // const jsondata = JSON.stringify(user)
// // console.log(jsondata)

// //convert json string  to json object

// const jsonData = '{"name":"krupa", "age":24,"city":"UK"}'
// const obj = JSON.parse(jsonData)
// console.log(obj.name);
// console.log(obj.age);

// //JS strings 
// //collection of characters enclosed within double quotes or single quotes or back tick

// var string = "krupa";
// console.log(string)

// //string concatination
// let f_name = "Krupa";
// let l_name = "hegde";
// let res = f_name + " " + l_name;
// console.log(res)

// //find the length of the given string 
// let city = "honnavar";
// console.log(city.length);

// //string methods
// //charAt() - 
// var str = "welcome";
// console.log(str.charAt(4));

// // toLowerCase()
// let str1 = "HELLO"
// console.log(str1.toLowerCase())

// //toUpperCase()
// let str2 = "byee";
// console.log(str2.toUpperCase())

// //substring() -doesnt support -ve index
// let str3 = "dhee coding lab"
// console.log(str3.substring(2))
// console.log(str3.substring(5))
// console.log(str3.substring(-1))// doesnt give -ve index give the exact string value

// //slice
// var str4 = "welcome welcome to dcl";
// console.log(str.slice(2))
// console.log(str4.slice(2, 9))
// console.log(str4.slice(-2)); //it will display the -ve index value 

// //replace()

// // console.log(str4.replace("welcome", "dont come"))

// //replaceAll()
// // console.log(str4.replaceAll("welcome", "come"))

function findeven(num) {
    if (num % 2 == 0) {
        console.log("even");

    } else {
        console.log("odd!")
    }
}
findeven(3)

let fname = "krupa"
fname.includes("hegde") ?
    console.log("my name is hegde") :
    console.log("your name is something else")

