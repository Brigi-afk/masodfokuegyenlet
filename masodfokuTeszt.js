import { masodfoku } from "./fuggvenyek.js";

function MasodfokuTeszt() {
    const esetlista = [
        {
           a: 1, 
           b: -1,
           c: -1,

           vart: "x1=1.61, x2=0.61",
           szoveg:"x1=1.61, x2=0.61"
        },
        {
            a: 1,
            b: 4,
            c: 4,
            
            vart:"x1=-2, x2=nincs",
            szoveg:"x1=-2, x2=nincs",
        },
        {
            a:6,
            a:3,
            a:2,

            vart:"nincs megoldás",
            szoveg:"nincs megoldás",
        },
    ]
for (let index = 0; index < esetlista.length; index++) {
    let eredmeny = masodfoku(esetlista[index].a, esetlista[index].b, esetlista[index].c);
    console.assert(
        eredmeny.x1 == esetlista[index].vart.x1 &&
        eredmeny.x2 == esetlista[index].vart.x2,
        `Hiba: $[esetlista.szoveg]`
    );
    
}
    console.log("Minden teszt lefutott")
}

MasodfokuTeszt();