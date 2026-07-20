var createHelloWorld = function () {
    return function () {
        return "Hello World";
    }
};

// Call the function
const fn = createHelloWorld();
console.log(fn());