import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-divider',
  imports: [CommonModule, FormsModule],
  templateUrl: './divider.component.html',
  styleUrl: './divider.component.css'
})
export class DividerComponent {
  // @Input() ottaa vastaan luvun pääkomponentilta
  @Input() numberToDivide: number = 0;

  selectedDivisor: number = 2; // Oletusarvo pudotusvalikossa
  divisionResult: number | null = null;
  
  // Lista luvuista 2-10 pudotusvalikkoa varten
  divisors: number[] = [2, 3, 4, 5, 6, 7, 8, 9, 10];

  divide(): void {
    if (this.selectedDivisor !== 0) {
      this.divisionResult = this.numberToDivide / this.selectedDivisor;
    }
  }
}
