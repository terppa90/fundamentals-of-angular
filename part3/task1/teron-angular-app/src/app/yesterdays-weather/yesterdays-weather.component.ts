import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-yesterdays-weather',
  imports: [],
  templateUrl: './yesterdays-weather.component.html',
  styleUrl: './yesterdays-weather.component.css'
})
export class YesterdaysWeatherComponent {
  // Määritellään muuttuja, jonka arvo tulee muualta 
  // (isäntä komponentilta lapsikomponentille)
  @Input() data: string = ''; 
}

/*
Tässä tehtävässä demonstroidaan tiedon siirtämistä isäntäkomponentilta (Parent) 
lapsikomponentille (Child).

@Input()-dekoraattori on eräänlainen vastaanotin, koska lapsikomponentti ei pääse 
suoraan käsiksi isäntäkomponentin muuttujiin, siksi lapsikomponenttiin on luotava 
ns. sisääntuloportti.

Isäntäkomponentin HTML-tiedostossa yhdistetään tieto lapselle käyttämällä 
hakasulkeita [].

Hakasulkeet kertovat Angularille, että kyseessä on Property Binding. 
Se sitoo isännän koodissa olevan muuttujan arvon lapsikomponentin @Input()-muuttujaan. 
Jos isännän muuttuja muuttuu, tieto päivittyy automaattisesti myös lapselle.

Kun tieto on saapunut lapsikomponentin luokkaan, se pitää vielä saada näkyviin 
käyttäjälle. Tätä kutsutaan interpolaatioksi.
*/
