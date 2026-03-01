/*
Your task is to re-create the calculator app from earlier, but this time using classes. 
The solution should contain 3 classes: One for the values, one for the calculator logic 
and main.ts where the software runs. Refer to the github example, if you are having issues.
*/

import { Calculator } from './calculator';

class Main {
    static run() {
        const arrayNumbers: number[] = [1, 5, 5, 5, 6];
        
        // Käytetään Calculator-luokkaa laskentaan
        const test = Calculator.calculate(arrayNumbers);

        console.log(`Sum: ${test.sum} & count: ${test.count}`);
    }
}

// Käynnistetään ohjelma
Main.run();