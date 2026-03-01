import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WeatherComponent } from './weather/weather.component';
import { YesterdaysWeatherComponent } from './yesterdays-weather/yesterdays-weather.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WeatherComponent, YesterdaysWeatherComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Fundamentals of Angular.js';
  name = 'Tero Kaihula';
  data = 'Eilisen sää'; // isäntä (parent ) pitää hallussaan tietoa muuttujassa data
}
