import { Directive, ElementRef, Input, OnInit, OnChanges } from '@angular/core';

@Directive({
  selector: '[appTextColor]'
})
export class TextColorDirective implements OnInit, OnChanges {
  // Otetaan väri vastaan inputina, joka on saman niminen kuin selektori
  @Input('appTextColor') color: string = '';

  // ElementRef is an Angular wrapper around the native element that the directive is applied to
  constructor(private element: ElementRef) {}

  ngOnInit() {
    this.changeColor();
  }

  // Päivittää värin, jos input muuttuu lennosta
  ngOnChanges() {
    this.changeColor();
  }

  private changeColor() {
    // JavaScriptiä, jolla muokataan CSS-tyyliä
    this.element.nativeElement.style.color = this.color || 'black';
  }
}
