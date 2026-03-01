import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RandomGeneratorComponent } from './random-generator/random-generator.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RandomGeneratorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Random number generator';
}
