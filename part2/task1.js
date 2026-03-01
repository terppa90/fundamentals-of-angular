/*
Your task is to convert the previous assignment (JS Assignment 2)
to use TypeScript. So exactly the same function, but add types for
the parameters.
*/
var printInfo = function (name, occupation, wage) {
    return "Hey, ".concat(name, ". You are an ").concat(occupation, " and your hourly wage is ").concat(wage, " dollars.\u00B4");
};
console.log(printInfo("Sam", "engineer", 25));
