/*
Your task is to write a function called "arraySum", 
which takes an array of numbers as its parameter and returns the sum.
So for example: console.log(arraySum([5, 5, 1, 3])); should print: 14
*/

const arraySum = (nums) => {
    let sum = 0;

    for(const num of nums) {
        sum += num;
    }

    return sum;
};

console.log(arraySum([5, 5, 1, 3]));