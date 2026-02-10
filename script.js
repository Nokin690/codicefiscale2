// Funzione che pulisce una parola
// toglie accenti, numeri e simboli, e mette tutto maiuscolo
const pulisciStringa = (str) =>
    str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Z]/gi, "").toUpperCase();

// Prende solo le consonanti da una parola
function estraiConsonanti(str) {
    return str.replace(/[AEIOU]/gi, '');
}

// Prende solo le vocali da una parola
function estraiVocali(str) {
    return str.replace(/[^AEIOU]/gi, '');
}

// Calcola i primi 3 caratteri del cognome
function parteCognome(cognome) {
    cognome = pulisciStringa(cognome); // pulisce
    let cons = estraiConsonanti(cognome); // consonanti
    let voc = estraiVocali(cognome); // vocali
    return (cons + voc + "XXX").substring(0, 3); // prende i primi 3
}

// Calcola i primi 3 caratteri del nome
function parteNome(nome) {
    nome = pulisciStringa(nome); // pulisce
    let cons = estraiConsonanti(nome); // consonanti
    let voc = estraiVocali(nome); // vocali

    // Regola speciale: se consonanti >=4, prendi 1,3,4
    if (cons.length >= 4) {
        return cons[0] + cons[2] + cons[3];
    }
    return (cons + voc + "XXX").substring(0, 3); // altrimenti primi 3
}

// Converte il numero del mese in lettera
function parteMese(meseIndex) {
    const codMese = "ABCDEHLMPRST"; // lettere dei mesi
    return codMese[meseIndex]; // meseIndex va da 0 a 11
}

// Calcola l’ultima lettera del codice fiscale (controllo)
function letteraControllo(cf15) {
    const valoriDispari = {
        '0': 1, '1': 0, '2': 5, '3': 7, '4': 9, '5': 13, '6': 15, '7': 17, '8': 19, '9': 21,
        'A': 1, 'B': 0, 'C': 5, 'D': 7, 'E': 9, 'F': 13, 'G': 15, 'H': 17, 'I': 19, 'J': 21,
        'K': 2, 'L': 4, 'M': 18, 'N': 20, 'O': 11, 'P': 3, 'Q': 6, 'R': 8, 'S': 12, 'T': 14,
        'U': 16, 'V': 10, 'W': 22, 'X': 25, 'Y': 24, 'Z': 23
    };

    const valoriPari = {
        '0': 0, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9,
        'A': 0, 'B': 1, 'C': 2, 'D': 3, 'E': 4, 'F': 5, 'G': 6, 'H': 7, 'I': 8, 'J': 9,
        'K': 10, 'L': 11, 'M': 12, 'N': 13, 'O': 14, 'P': 15, 'Q': 16, 'R': 17, 'S': 18, 'T': 19,
        'U': 20, 'V': 21, 'W': 22, 'X': 23, 'Y': 24, 'Z': 25
    };

    let somma = 0;
    for (let i = 0; i < 15; i++) {
        let c = cf15[i];
        // i+1 perché la prima è dispari, seconda pari, ecc
        somma += ((i + 1) % 2 !== 0) ? valoriDispari[c] : valoriPari[c];
    }

    return String.fromCharCode(65 + (somma % 26)); // ritorna lettera finale
}

// Funzione principale che calcola tutto
// ... (tieni le tue funzioni estraiConsonanti, parteNome, ecc. sopra)

// Funzione principale che calcola tutto
function eseguiCalcolo() {
    const cognome = document.getElementById("cognome").value;
    const nome = document.getElementById("nome").value;
    const sesso = document.getElementById("sesso").value.toUpperCase();
    const dataVal = document.getElementById("data").value; // Formato YYYY-MM-DD
    const comuneCodice = document.getElementById("comune").value.toUpperCase();

    if (!cognome || !nome || !dataVal || !comuneCodice) {
        alert("Per favore, compila tutti i campi e seleziona il comune.");
        return;
    }

    // Gestione corretta della data YYYY-MM-DD
    const partiData = dataVal.split("-");
    const annoStr = partiData[0].substring(2, 4); // Prende le ultime due cifre dell'anno
    const meseNum = parseInt(partiData[1]) - 1;   // I mesi in JS vanno da 0 a 11
    const giornoNum = parseInt(partiData[2]);

    const meseLettera = parteMese(meseNum);
    
    let giornoCalcolato = giornoNum;
    if (sesso === "F") giornoCalcolato += 40;
    const giornoStr = giornoCalcolato.toString().padStart(2, '0');

    const cf15 = parteCognome(cognome) +
                 parteNome(nome) +
                 annoStr +
                 meseLettera +
                 giornoStr +
                 comuneCodice;

    const controllo = letteraControllo(cf15);
    
    // Mostra il risultato nel paragrafo con id="risultato"
    document.getElementById("risultato").innerText = cf15 + controllo;
}

// FONDAMENTALE: Collega la funzione al click del bottone quando la pagina è carica
window.onload = function() {
    document.getElementById("calcola").onclick = eseguiCalcolo;
};