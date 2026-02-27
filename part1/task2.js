/*
Write a function called "print" that takes three parameters:
name, occupation and wage. The function should return all of the
information in a sentence, so for example "console.log(print("Sam", "Engineer", 25"))
could return: Hey, Sam. You are an engineer and your hourly wage is 25 dollars.
*/
var printInfo = function (name, occupation, wage) {
    return "Hey, ".concat(name, ". You are an ").concat(occupation, " and your hourly wage is ").concat(wage, " dollars.");
};
console.log(printInfo("Sam", "engineer", 25));
