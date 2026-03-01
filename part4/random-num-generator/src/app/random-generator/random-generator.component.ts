import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; //For *ngIf
import { DividerComponent } from '../divider/divider.component';

@Component({
  selector: 'app-random-generator',
  imports: [FormsModule, CommonModule, DividerComponent],
  templateUrl: './random-generator.component.html',
  styleUrl: './random-generator.component.css'
})
export class RandomGeneratorComponent {
  randomNumber: number = 0;
  userInput: number = 0;
  totalResult: number = 0;
  isOn: boolean = false;

  generateNumber(): void {
    this.isOn = true;
    // Math.random() returns a float between 0 and 1
    // then multiply by 100 and floor it to get a whole number
    this.randomNumber = Math.floor(Math.random() * 100) + 1;

    // Addition
    this.totalResult = this.randomNumber + this.userInput;
  }
}
