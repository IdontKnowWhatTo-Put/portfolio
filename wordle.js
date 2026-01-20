let lista = ["and", "are", "for", "you", "not", "the", "all", "new", "was", "can", "has", "but", "our", "one", "may", "out", "use", "any", "see", "his", "who", "now", "get", "how", "its", "top", "had", "day", "two", "buy", "her", "add", "nay", "she", "set", "map", "way", "off", "did", "car", "own", "end", "him", "per", "big", "law", "art", "usa", "old", "non", "why", "low", "man", "job", "too", "men", "box", "air", "yes", "hot", "say", "tip", "gun", "tax", "got", "let", "act", "red", "key", "few", "age", "bot", "pay", "war", "gut", "fax", "yet", "sun", "run", "net", "put", "try", "god", "log", "bat", "fun", "pry", "lot", "ask", "due", "sit", "pro", "pin", "ago", "gym", "via", "bad", "far", "win", "oil"]
let sana = lista[Math.floor(Math.random()*100)]
//console.log(sana)

let korkeusTaso = 1

let oikein = []

function punainen() {
    x = document.getElementById("num" + String(i));
    x.style.backgroundColor = "rgba(205, 28, 28, 1)";
    x.setAttribute("disabled", "true")
    oikein.push(false)
}
function viher() {
    x = document.getElementById("num" + String(i));
    x.style.backgroundColor = "rgba(31, 196, 55, 1)";
    x.setAttribute("disabled", "true")
    oikein.push(true)
}
function keltainen() {
    x = document.getElementById("num" + String(i));
    x.style.backgroundColor = "rgba(219, 202, 23, 1)";
    x.setAttribute("disabled", "true")
    oikein.push(false)
}

let i = 1



function tarkista() {
    oikein = []
    l = i+3
    s = 1
        while(i < l) {
    console.log("start", i, s)
    p = document.getElementById("num" + String(i)).value
    p = p.toLowerCase()
    if(sana[s-1] == p) {
        console.log("ya")
        viher()
    }
    else if(sana.indexOf(p) > -1) {
        console.log("yo", sana[s-1])
        keltainen()
    }
    else {
        punainen()
    }
    i += 1
    s += 1
    }
    korkeusTaso++
    if(oikein[0] == true && oikein[1] == true && oikein[2] == true) {
        document.getElementById("popup").style.display = "block"
        document.getElementById("popupText").innerHTML = "Onnitteluni, olet voittaja!"
        document.getElementById("vastaus").innerHTML = "vastasit oikein sanan " + '"' + sana + '"'
    }
    else if(korkeusTaso > 5) {
        document.getElementById("popup").style.display = "block"
        document.getElementById("popupText").innerHTML = "Sori, parempi onni ensikerralla"
        document.getElementById("vastaus").innerHTML = "oikea vastaus olisi ollut " + '"' + sana + '"'
    }
    return(i)
}

function painallus(event) {
if (event.key === 'Enter') {
        tarkista()
    }
}
const o = document.querySelectorAll('input')
function redo() {
    document.getElementById("popup").style.display = "none"
    i = 1
    korkeusTaso = 1
    oikein = []
    sana = lista[Math.floor(Math.random()*100)]
    o.forEach(o => {
        o.removeAttribute('disabled')
        o.style.backgroundColor = "rgba(0, 0, 0, 0.3)";
        o.value = null
    });
    return(i, korkeusTaso, oikein, sana)
}