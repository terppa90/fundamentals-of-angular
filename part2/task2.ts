/*
Your task is to write an TS function that takes your shoesize (in US or EU size) 
and converts it...(converting from US to EU)
*/

function convertShoeSize(shoeSize: number): number {
    const offset: number = 33;

    return offset + shoeSize;
}

console.log(convertShoeSize(8)); //Outputs 41