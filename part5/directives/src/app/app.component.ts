import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TextColorDirective } from './text-color.directive';
import { HighlightTextDirective } from './highlight-text.directive';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TextColorDirective, HighlightTextDirective, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  isVisible: boolean = false;
  // Määritellään lista, joka iteroidaan templaatissa *ngFor -direktiivillä läpi
  items: string[] = ['Finland', 'Sweden', 'Estonia', 'Spain', 'Japan'];

  // Oletuksena home/etusivu
  selectedTab: string = 'home';

  // Metodi, jolla näytetään/piilotetaan kuva
  toggleImage() {
    this.isVisible = !this.isVisible;
  }

  // Metodi välilehden vaihtoon
  setTab(tabName: string) {
    this.selectedTab = tabName;
  }
}
