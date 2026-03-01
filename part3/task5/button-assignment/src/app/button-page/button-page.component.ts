import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-button-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './button-page.component.html',
  styleUrl: './button-page.component.css'
})
export class ButtonPageComponent {
  buttonMessage: string = 'You clicked the button!';
  isOn: boolean = false;
  inputText: string = '';

  toggleColorAndMessage() {
    this.isOn = !this.isOn;
  }

  getButtonColor() {
    return this.isOn ? 'green' : 'red';
  }
}
