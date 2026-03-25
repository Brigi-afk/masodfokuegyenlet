export function masodfoku(a, b, c) {
    const diszkriminans = b*b - 4 * a * c;

    //x1 = (-b +- Math.sqrt(+b*b-4*a*c))/2*a
    //x2 = (-b +- Math.sqrt(+b*b-4*a*c))/2*a

    if (diszkriminans > 0) {
        const x1 = (-b + Math.sqrt(diszkriminans))/(2 * a);
        const x2 = (-b - Math.sqrt(diszkriminans))/(2 * a);
        return {
            x1: x1,
            x2: x2};

    }else if (diszkriminans === 0) {
        const x = -b / (2 * a);
        return {
            x1: x,
            x2: x};
    }else{
        return {
            x1: "Nincs valós megoldás",
            x2:"Nincs valós megoldás"
        };
    }
}