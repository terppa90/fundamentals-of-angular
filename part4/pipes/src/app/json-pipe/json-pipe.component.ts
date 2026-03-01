import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-json-pipe',
  imports: [CommonModule],
  templateUrl: './json-pipe.component.html',
  styleUrl: './json-pipe.component.css'
})
export class JsonPipeComponent {
  testObject = { name: 'Sam', age: 51, job: 'Teacher', address: {
      street: '123 Elm St',
      city: 'Somewhere',
      postalCode: '12345'
    }, };
  testArray = [5, 15, 53, 1, 2];
}