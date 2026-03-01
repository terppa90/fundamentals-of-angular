import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CleanReversePipe } from '../clean-reverse.pipe'; // Tuo oma pipe

@Component({
  selector: 'app-custom-pipe',
  imports: [CommonModule, FormsModule, CleanReversePipe],
  templateUrl: './custom-pipe.component.html',
  styleUrl: './custom-pipe.component.css'
})
export class CustomPipeComponent {
  userInput: string = '';
  processedResult: string = '';

  processText(): void {
    this.processedResult = this.userInput;
  }
}
