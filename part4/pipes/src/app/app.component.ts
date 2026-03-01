import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FirstPipesComponent } from './first-pipes/first-pipes.component';
import { JsonPipeComponent } from './json-pipe/json-pipe.component';
import { CustomPipeComponent } from './custom-pipe/custom-pipe.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FirstPipesComponent, JsonPipeComponent, CustomPipeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'pipes';
}
