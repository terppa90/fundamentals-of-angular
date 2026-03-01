import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Sisältää pipet

@Component({
  selector: 'app-first-pipes',
  imports: [CommonModule],
  templateUrl: './first-pipes.component.html',
  styleUrl: './first-pipes.component.css'
})
export class FirstPipesComponent {
  today: Date = new Date();
  amount: number = 5365.75;
  percent: number = 0.111;
  message: string = "Tämän pitäisi muuttua suuraakkosiksi";
}
