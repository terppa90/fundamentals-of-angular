import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { CalculatorComponent } from './calculator/calculator.component';
import { TextEditorComponent } from './text-editor/text-editor.component';
import { QuizComponent } from './quiz/quiz.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'calculator', component: CalculatorComponent },
    { path: 'editor', component: TextEditorComponent },
    { path: 'quiz', component: QuizComponent }
];
