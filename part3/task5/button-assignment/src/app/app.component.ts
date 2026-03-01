import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonPageComponent } from './button-page/button-page.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'button-assignment';
}
