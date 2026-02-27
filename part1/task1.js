/*
Your task is to write a function called "arraySum",
which takes an array of numbers as its parameter and returns the sum.
So for example: console.log(arraySum([5, 5, 1, 3])); should print: 14
*/
var arraySum = function (nums) {
    var sum = 0;
    for (var _i = 0, nums_1 = nums; _i < nums_1.length; _i++) {
        var num = nums_1[_i];
        sum += num;
    }
    return sum;
};
console.log(arraySum([5, 5, 1, 3]));
