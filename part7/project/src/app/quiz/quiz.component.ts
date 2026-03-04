import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quiz',
  imports: [FormsModule, CommonModule],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css'
})
export class QuizComponent {
  userAnswers = { q1: '', q2: '', q3: '' };
  correctAnswers = { q1: 'Angular', q2: 'TypeScript', q3: 'Google' };
  score: number | null = null;
  submitted = false;

  /*
    Validates the users answers against the correct ones, 
    calculates the final score, and switches the view to results.
  */
  submitQuiz() {
    this.score = 0;

    // Compare each user selection to the corresponding correct answer
    if (this.userAnswers.q1 === this.correctAnswers.q1) this.score++;
    if (this.userAnswers.q2 === this.correctAnswers.q2) this.score++;
    if (this.userAnswers.q3 === this.correctAnswers.q3) this.score++;

    // Set submitted to true to trigger the results template via *ngIf
    this.submitted = true;
  }
}

/* 
     LOGIC OVERVIEW:
     1. userAnswers: Stores the values selected by the user from the dropdown menus.
     2. correctAnswers: A static object used as a reference to validate the users choices.
     3. score: Tracks the number of correct answers (initialized as null to hide results initially).
     4. submitted: A boolean flag to toggle between the quiz questions and the results view.
*/
