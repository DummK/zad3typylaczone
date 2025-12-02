type Karta = {
    typ: 'karta',
    numerKarty: number,
    CVV: number,
    dataWaznosci: Date,
}
type Blik = {
    typ: 'blik',
    kod: number,
}
type Przelew = {
    typ: 'przelew',
    numerKonta: string,
    tytulPrzelewu: string,
}
type PayPal = {
    typ: 'paypal',
    email: string,
}

type Platnosc = Karta | Blik | Przelew | PayPal;

type zrealizowanePlatnosci = {
    platnosc: Platnosc,
    kwota: number,
}

let platnosci: zrealizowanePlatnosci[] = [];

function obliczProwizje(typ: 'karta' | 'blik' | 'przelew' | 'paypal'):number {
    if(typ === 'karta') {
        return 0.05;
    }
    else if(typ === 'blik') {
        return 0.1;
    }
    else if(typ === 'przelew') {
        return 0.02;
    }
    else if(typ === 'paypal') {
        return 0.2;
    }
    else {
        throw Error;
    }
}

function zaplac(platnosc: Platnosc, kwota: number) {
    console.log("Przetwarzanie platnosci")
    if(platnosc.typ === 'karta') {
        console.log('. ')
        if(platnosc.dataWaznosci.valueOf() > Date.now()) {
            console.log('. ')
            if(platnosc.numerKarty.toString().length == 16) {
                console.log('. ')
                if(platnosc.CVV.toString().length == 3) {
                    console.log('. ')
                    let finalnaKwota: number = kwota + kwota * obliczProwizje(platnosc.typ);
                    platnosci.push({
                        platnosc: platnosc,
                        kwota: finalnaKwota,
                    })
                    console.log("Zapłacono")
                }
                else {
                    throw Error();
                }
            }
            else {
                throw Error();
            }
        }
        else {
            throw Error();
        }
    }
    else if(platnosc.typ === 'blik') {
        console.log('. ')
        if(platnosc.kod.toString().length == 6) {
            console.log('. ')
            let finalnaKwota: number = kwota + kwota * obliczProwizje(platnosc.typ);
            platnosci.push({
                platnosc: platnosc,
                kwota: finalnaKwota,
            })
            console.log("Zapłacono")
        }
        else {
            throw Error();
        }
    }
    else if(platnosc.typ === 'przelew') {
        console.log('. ')
        if(platnosc.numerKonta.length == 24) {
            console.log('. ')
            let finalnaKwota: number = kwota + kwota * obliczProwizje(platnosc.typ);
            platnosci.push({
                platnosc: platnosc,
                kwota: finalnaKwota,
            })
            console.log("Zapłacono")
        }
        else {
            throw Error();
        }
    }
    else if(platnosc.typ === 'paypal') {
        console.log('. ')
        if(platnosc.email.includes('@') && platnosc.email.includes('.')) {
            console.log('. ')
            let finalnaKwota: number = kwota + kwota * obliczProwizje(platnosc.typ);
            platnosci.push({
                platnosc: platnosc,
                kwota: finalnaKwota,
            })
            console.log("Zapłacono")
        }
        else {
            throw Error();
        }
    }
    else {
        throw Error();
    }
}

function wyswietlPlatnosci() {
    console.log("***Platnosci***");
    for (const p of platnosci) {
        console.log(p.platnosc);
        console.log(p.kwota);
    }
    console.log("**************")
}

let platnosc1: Platnosc = {
    typ: 'blik',
    kod: 123456,
}

let platnosc2: Platnosc = {
    typ: 'karta',
    numerKarty: 1111222233334444,
    CVV: 123,
    dataWaznosci: new Date('2030-05-01'),
}

let platnosc3: Platnosc = {
    typ: 'przelew',
    numerKonta: "109010140000071219812874",
    tytulPrzelewu: "PogChamp"
}

let platnosc4: Platnosc = {
    typ: 'paypal',
    email: "bomba@fjut.com"
}

zaplac(platnosc1, 30);
zaplac(platnosc2, 900);
zaplac(platnosc3, 20000)
zaplac(platnosc4, 3000);
wyswietlPlatnosci();