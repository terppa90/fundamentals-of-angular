/*
Your task is to write a function called "castValue" that takes an "unknown"
type as its parameter. The function should return the input
(but only if it is a string or a number) as an assigned type, so not "unknown".
If the type is not known, the function should return an error message.
*/
function castValue(value) {
    if (typeof value === 'string') {
        var stringValue = value;
        console.log(stringValue);
    }
    else if (typeof value === 'number') {
        var numberValue = value;
        console.log(numberValue);
    }
    else {
        console.log("Sorry, this is an unsupported type");
    }
}
castValue("Word");
castValue(525);
castValue(false);
