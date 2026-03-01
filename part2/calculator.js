"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Calculator = void 0;
var result_1 = require("./result");
var Calculator = /** @class */ (function () {
    function Calculator() {
    }
    Calculator.calculate = function (numbers) {
        var sum = 0;
        var count = numbers.length;
        for (var i = 0; i < count; i++) {
            sum += numbers[i];
        }
        return new result_1.ArrayResult(sum, count);
    };
    return Calculator;
}());
exports.Calculator = Calculator;
