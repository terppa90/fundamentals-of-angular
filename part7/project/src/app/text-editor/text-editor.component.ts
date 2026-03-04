import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-editor',
  imports: [FormsModule],
  templateUrl: './text-editor.component.html',
  styleUrl: './text-editor.component.css'
})
export class TextEditorComponent {
  text: string = '';

  // Converts the entire string in the editor to uppercase.
  toUpperCase() { this.text = this.text.toUpperCase(); }
  // Converts the entire string in the editor to lowercase.
  toLowerCase() { this.text = this.text.toLowerCase(); }
  // Clears all content from the editor.
  clearText() { this.text = ''; }

  // A getter that returns the current word count. Updates automatically when the 
  // text changes.
  get wordCount(): number {
    if (!this.text || this.text.trim().length === 0) {
      return 0;
    }
    // Split the text by spaces and filter out empty strings.
    return this.text.trim().split(/\s+/).length;
  }
}
