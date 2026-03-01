import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cleanReverse'
})
export class CleanReversePipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return value;

    // A. Poistetaan kaikki paitsi kirjaimet (a-z, A-Z ja ääkköset)
    const onlyLetters = value.replace(/[^a-zA-ZåäöÅÄÖ]/g, '');

    // B. Käännetään merkkijono
    // Split pilkkoo taulukoksi, reverse kääntää järjestyksen, join yhdistää takaisin
    return onlyLetters.split('').reverse().join('');
  }

}
