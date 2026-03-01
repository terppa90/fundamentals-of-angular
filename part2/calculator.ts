import { ArrayResult } from './result';

export class Calculator {
    public static calculate(numbers: number[]): ArrayResult {
        let sum = 0;
        const count = numbers.length;

        for (let i = 0; i < count; i++) {
            sum += numbers[i];
        }

        return new ArrayResult(sum, count);
    }
}