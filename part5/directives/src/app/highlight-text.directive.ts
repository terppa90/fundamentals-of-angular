import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightText]',
  standalone: true
})
export class HighlightTextDirective implements OnInit {
  // Ensimmäinen input ottaa vastaan fonttikoon
  @Input('appHighlightText') fontSize: string = '16px';

  // Toinen input mahdollistaa taustavärin määrittelyn erikseen
  @Input() bgColor: string = 'yellow';

  constructor(private element: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    // Asetetaan fonttikoko
    this.renderer.setStyle(this.element.nativeElement, 'font-size', this.fontSize);
    
    // Asetetaan taustaväri
    this.renderer.setStyle(this.element.nativeElement, 'background-color', this.bgColor);
    
    // Lisätään hieman tyylejä
    this.renderer.setStyle(this.element.nativeElement, 'padding', '2px 8px');
    this.renderer.setStyle(this.element.nativeElement, 'border-radius', '4px');
  }
}
