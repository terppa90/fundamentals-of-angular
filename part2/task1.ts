/*
Your task is to convert the previous assignment (JS Assignment 2) 
to use TypeScript. So exactly the same function, but add types for 
the parameters.
*/

const printInfo = (name: String, occupation: String, wage: number) => {
    return `Hey, ${name}. You are an ${occupation} and your hourly wage is ${wage} dollars.´`
};

console.log(printInfo("Sam", "engineer", 25));