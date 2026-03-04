import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculator',
  imports: [FormsModule, CommonModule],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.css'
})
export class CalculatorComponent {
  num1: number = 0;
  num2: number = 0;
  result: number | null = null;

  // Performs the selected arithmetic operation based on the operator string
  calculate(op: string) {
    if (op === '+') this.result = this.num1 + this.num2;
    if (op === '-') this.result = this.num1 - this.num2;
    if (op === '*') this.result = this.num1 * this.num2;
    if (op === '/') this.result = this.num2 !== 0 ? this.num1 / this.num2 : 0;
  }
}

/* 
     LOGIC OVERVIEW:
     The calculator uses two-way data binding ([(ngModel)]) to link the input fields 
     directly to 'num1' and 'num2'. The 'result' variable stores the outcome 
     of the calculation and is displayed only when it is no longer null.
*/