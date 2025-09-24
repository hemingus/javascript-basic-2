/******************************************************************************
Funksjoner og metoder oppgave

Les oppgaveteksten NØYE. Vis noen eksempler i koden din som tester
funksjonene og metodene dine. Bruk en variasjon av pilfunksjoner (arrow functions)
og funksjoner laget med nøkkelordet `function`.

Legg til kommentarer i koden din som kort forklarer hva den gjør.

******************************************************************************/

/******************************************************************************
1.

Lag følgende funksjon:

Funksjonen skal ta inn et tall som parameter og returnere
"Oddetall" hvis tallet er et oddetall og "Partall" hvis tallet er et partall.
(PS: Funksjonen skal bruke return, du skal ikke bruke console log inni
funksjonen)

******************************************************************************/

// Skriv koden for oppgave 1 her

function oddeEllerPar(tall) {
    return tall % 2 === 0 ? "Partall" : "Oddetall";
}

console.log(oddeEllerPar(1));
console.log(oddeEllerPar(4));

/******************************************************************************
2.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter og returnere stringen
i STORE BOKSTAVER med et utropstegn på slutten.

Eksempel: "Dette er kult" skal returnere "DETTE ER KULT!"

******************************************************************************/

// Skriv koden for oppgave 2 her

function hevStemmen(melding) {
    return `${melding.toUpperCase()}!`
}

console.log(hevStemmen("Dette er kult"));

/******************************************************************************
3.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere:

 - Et navn (string)
 - En time på døgnet (nummer)

Funksjonen skal returnere:
"Ugyldig tid" hvis timeverdien er mindre enn 0.
"God natt (mottatt navn)" hvis timeverdien er mellom 0 og 5.
"God morgen (mottatt navn)" hvis timeverdien er mellom 6 og 11.
"God dag (mottatt navn)" hvis timeverdien er mellom 12 og 17.
"God kveld (mottatt navn)" hvis timeverdien er mellom 18 og 23.
"Ugyldig tid" hvis timeverdien er større enn 23.

Hvis ingen timeverdi mottas, skal funksjonen returnere en feilmelding.

******************************************************************************/

// Skriv koden for oppgave 3 her

function tidsHilsen(navn, tid) {
    if (tid >= 0 && tid <= 5) {
        return `God natt ${navn}`
    } else if (tid >= 6 && tid <= 11) {
        return `God morgen ${navn}`
    } else if (tid >= 12 && tid <= 17) {
        return `God dag ${navn}`
    } else if (tid >= 18 && tid <= 23) {
        return `God kveld ${navn}`
    }
    return "Ugyldig tid"
}

console.log(tidsHilsen("ole", 23));
/******************************************************************************
4.

Lag følgende funksjon:

Funksjonen skal ta inn en array som parameter og returnere arrayen
med første og siste indeks fjernet.

Eksempel 1: ["Rød", "Grønn", "Blå", "Gul"] skal returnere ["Grønn", "Blå"].

Eksempel 2: ["En", "To", "Tre", "Fire", "Fem", "Seks"] skal returnere
["To", "Tre", "Fire", "Fem"].

******************************************************************************/

// Skriv koden for oppgave 4 her
let a = ["Rød", "Grønn", "Blå", "Gul"]
let b = ["En", "To", "Tre", "Fire", "Fem", "Seks"]

function trimArray(array) {
    return array.slice(1, -1);
}

/******************************************************************************
5.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter.

Bruk stringmetoder på stringen for å gjøre følgende:
 - Erstatt ordet "vanskelig" med "gøy".
 - Fjern mellomrom fra starten og slutten av stringen.

Returner deretter den oppdaterte stringen.

Eksempel 1: "  Javascript er vanskelig   " skal returnere "Javascript er gøy".
Eksempel 2: " Det er vanskelig å bruke metoder " skal returnere "Det er gøy å bruke metoder".
Eksempel 3: "   vanskelig        " skal returnere "gøy".

******************************************************************************/

// Skriv koden for oppgave 5 her

function vanskelig(tekst) {
    return tekst.replace("vanskelig", "gøy").trim();
}
console.log(vanskelig("    vanskelig    "));
console.log(vanskelig("Det er vanskelig å ha det gøy"));
/******************************************************************************
6.

Fullfør følgende steg for å manipulere "items"-arrayet. Hvert steg skal
fullføres ved å bruke passende array-metoder.

*******************************************************************************/

const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

/*******************************************************************************
Steg 1: Fjern det første elementet ("Bok") fra arrayen ved hjelp av riktig metode.

Steg 2: Finn og erstatt "Viskelær" med "Linjal" i arrayen.

Steg 3: Bruk splice-metoden til å fjerne både "Penn" og "Notatbok", og legg til "Markeringspenn" i deres plass.

Steg 4: Kombiner alle elementene i arrayen til en enkelt string ved å bruke " | " som separator.

Ekstra utfordring: Lag et nytt array som kun inkluderer elementer som inneholder bokstaven "e".

******************************************************************************/

// Skriv koden for oppgave 6 her

// steg 1
console.log("Steg 1")
items.shift();
console.log(items);

// steg 2
console.log("Steg 2")
items[items.indexOf("Viskelær")] = "Linjal";
console.log(items);

// steg 3
console.log("Steg 3")
items.splice(0, 2, "Markeringspenn");
console.log(items);

// steg 4
console.log("Steg 4")
const enkelt_string = items.join(" | ");
console.log(enkelt_string);

// Ekstra
console.log("Ekstra")
const newArray = items.filter(elem => elem.includes("e"));
console.log(newArray);

/******************************************************************************
7.

EKSTRA UTFORDRING #1:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere, en array og en string.

Sjekk om arrayen inneholder stringen. Hvis den gjør det, fjern elementet
fra arrayet og returner den oppdaterte arrayen.

Hvis arrayet ikke inneholder stringen, legg stringen til på slutten
av arrayet og returner det oppdaterte arrayet.

Eksempel 1: (["Rød", "Grønn"], "Blå") --> ["Rød", "Grønn", "Blå"]
Eksempel 2: (["Rød", "Grønn", "Blå"], "Grønn") --> ["Rød", "Blå"]
Eksempel 3: (["En", "To", "Tre"], "Fire") --> ["En", "To", "Tre", "Fire"]
Eksempel 4: (["En", "To", "Tre"], "To") --> ["En", "Tre"]

******************************************************************************/

// Skriv koden for oppgave 7 her

function func(arr, str) {
    if (arr.includes(str)) {
        arr = arr.filter(elem => elem !== str);
        return arr;
    }
    arr.push(str);
    return arr;
}

console.log(func(["Rød", "Grønn"], "Blå"));
console.log(func(["Rød", "Grønn", "Blå"], "Grønn"));

/******************************************************************************
8.

EKSTRA UTFORDRING #2:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn ett parameter.

Hvis parameteret er en string:
Returner stringen med "😎" lagt til i starten og slutten.

Hvis parameteret er et tall:
Doble verdien, konverter den til en string, og returner den med "😎" lagt til i
starten og slutten.

Hvis parameteret er en boolean:
Returner "😎Ja😎" hvis parameteret er true, eller "😎Slapp av😎" hvis parameteret er false.

Hvis parameteret er en annen datatype:
Returner "😎Kun primitive verdier😎".

******************************************************************************/

// Skriv koden for oppgave 8 her

function smiley(input) {
    switch (typeof input) {
        case "string": 
            return `😎${input}😎`;
        case "number":
            return `😎${input*2}😎`;
        case "boolean":
            return input ? "😎Ja😎" : "😎Slapp av😎";
        default:
            return "😎Kun primitive verdier😎";
    }
}

console.log(smiley(true));
console.log(smiley(false));
console.log(smiley("Yayaya"));
console.log(smiley(24));
console.log(smiley(new String("Hello")));

console.log("<- Assignment Complete ->");