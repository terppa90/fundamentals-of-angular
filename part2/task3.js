/*
Your task is to create a simple function called "calcArray" that returns:
a. sum of the elements from an array
b. returns the count of elements in the array.
*/
function calcArray(numbers) {
    var sum = 0;
    var count = numbers.length;
    for (var i = 0; i < count; i++) {
        sum += numbers[i];
    }
    return {
        sum: sum,
        count: count
    };
}
var arrayNumbers = [1, 5, 5, 5, 6];
var test = calcArray(arrayNumbers);
console.log("Sum: ".concat(test.sum, " & count: ").concat(test.count));
