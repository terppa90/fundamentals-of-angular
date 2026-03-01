"use strict";
/*
Your task is to re-create the calculator app from earlier, but this time using classes.
The solution should contain 3 classes: One for the values, one for the calculator logic
and main.ts where the software runs. Refer to the github example, if you are having issues.
*/
Object.defineProperty(exports, "__esModule", { value: true });
var calculator_1 = require("./calculator");
var Main = /** @class */ (function () {
    function Main() {
    }
    Main.run = function () {
        var arrayNumbers = [1, 5, 5, 5, 6];
        // Käytetään Calculator-luokkaa laskentaan
        var test = calculator_1.Calculator.calculate(arrayNumbers);
        console.log("Sum: ".concat(test.sum, " & count: ").concat(test.count));
    };
    return Main;
}());
// Käynnistetään ohjelma
Main.run();
