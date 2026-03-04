# Angular Final Project

This project is the final assignment for the Angular course. It is a Single Page Application (SPA) that includes a basic calculator, text-editor and simple quiz components.

## Features

The application consists of four main views:

1.  **Home Page:** An overview of the project, explaining the purpose of each view and the technologies used.
2.  **Calculator:** A functional arithmetic tool demonstrating **Two-Way Data Binding** and mathematical logic.
3.  **Text Editor:** A string manipulation tool featuring real-time word counting and text formatting.
4.  **Interactive Quiz:** A knowledge test that evaluates user input and provides dynamic feedback using **Structural Directives**.

## Technologies Used

*   **Framework:** Angular
*   **Language:** TypeScript & JavaScript
*   **Styling:** Modern CSS3
*   **Routing:** Angular Router for seamless navigation
*   **Forms:** Template-driven forms with `[(ngModel)]`

## How it was Created

### 1. Architecture & Components
The project was initialized using the Angular CLI. I created components for each feature. This keeps the codebase maintainable and organized.

### 2. Navigation & Routing
I implemented the Angular Router to handle navigation without page reloads. The AppComponent serves as the main layout, containing a navigation bar and a router-outlet for rendering views.

### 3. Logic Implementation
*   **Data Binding:** I utilized `[(ngModel)]` extensively to link the UI elements (inputs, textareas, selects) directly to the TypeScript logic.
*   **Dynamic Computing:** For the Text Editor, I implemented a Getter method to handle real-time word counting.
*   **Error Handling:** Basic error handling was added, such as preventing division by zero in the calculator and managing null states in the quiz.

### 4. Styling & UX
The user interface was designed to be clean and professional. I avoided unnecessary decorations to focus on usability. CSS Grid and Flexbox were used to ensure that the tools (like the Calculator buttons) are perfectly aligned and responsive.

## Technical Highlights
*   **Strict Typing:** Utilized TypeScript's type safety to prevent errors (e.g., handling null scores in the Quiz).
*   **Regex Integration:** Used regular expressions for accurate string splitting in the Text Editor.
*   **Clean Code:** All components are documented with comments explaining the underlying logic.

---
**Created by:** Tero Kaihula  
**Year:** 2026