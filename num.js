let point = 0
let numArray = []
const amount = 100
let i = 0
while(i < amount) {
    i++
    numArray.push(String(i))
}

let answered = 0
let nameArray = ["uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci", "undici", "dodici", "tredici", "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove", "venti", "ventuno", "ventidue", "ventitre", "ventiquattro", "venticinque", "ventisei", "ventisetta", "ventotto", "ventinove"]
function Naming(var1) {
    m = 0
    nameArray.push(var1 + "a")
    while(m < 9) {
        r = var1 + nameArray[m]
        nameArray.push(r) 
        m++ 
    }
}
Naming("trent")
Naming("quarant")
Naming("cinquant")
Naming("sessant")
Naming("settanat")
Naming("ottant")
Naming("novant")
nameArray.push("cento")
//nameArray[2] = "tre"
nameArray[50] = "cinquantuno"
nameArray[77] = "settantotto"
const l = document.querySelectorAll('.tile')
console.log(nameArray, numArray, answered)
let namelist1 = []
let list = [-1, -1]
let numlist1 = []
let colorList = []
function Assing() {
    answered = 0
    list = [-1, -1]
    l.forEach(l => {
        l.removeAttribute("disabled")
    });
    l.forEach(l => {
        l.style.backgroundColor = "rgba(0, 0, 0, 0.3)"
    });
    console.log("restarting")
    namelist1 = []
    numlist1 = []
    document.getElementById("popup").style.display = "none"
    for(i = 0; i < 6; i++) {
    while(true) {
        var1 = Math.floor(Math.random() * 6) + 1
        if(namelist1.includes(var1) == false) {
            namelist1.push(var1)
            break
    }}
    while(true) {
        var3 = Math.floor(Math.random() * 6) + 1
        if(numlist1.includes(var3) == false) {
            numlist1.push(var3)
            break
    }}
    var2 = Math.floor(Math.random() * 100)
    document.getElementById("names" + var3).innerHTML = nameArray[var2]
    document.getElementById("numbers" + var1).innerHTML = numArray[var2]
    }
    return(answered)
}

let nodelist = []

function green(num) {
    num[0] = "#names" + num[0]
    num[1] = "#numbers" + num[1]
    nodeList = document.querySelectorAll(num);
    for (i = 0; i < nodeList.length; i++) {
        nodeList[i].style.backgroundColor = "rgba(31, 196, 55, 0.3)";}
}


function number(num, num2) {
    if(num2 == 1) {
        list[0] = nameArray.indexOf(document.getElementById("names" + num).innerHTML)
        colorList[0] = num}
    else {
        list[1] = numArray.indexOf(document.getElementById("numbers" + num).innerHTML)
        colorList[1] = num}

    if(list[0] !== -1 && list[1] !== -1) {
        if(list[0] == list[1]) {
            x = document.getElementById("names" + colorList[0])
            y = document.getElementById("numbers" + colorList[1])
            x.setAttribute("disabled", "true")
            y.setAttribute("disabled", "true")
            answered++
            green(colorList)
            list = [-1, -1]
        }
        else {
            document.getElementById("popup").style.display = "block"
            document.getElementById("popupText").innerHTML = "The Llama feels betrayed, it trusted you and yet you failed with only " + point + " points ):"
            point = 0
            answered = 0
        }


    }
    else {
        
    }
console.log(answered, "yeet")
if(answered > 5) {
point++
document.getElementById("popup").style.display = "block"
document.getElementById("popupText").innerHTML = "The Llama is overjoyed, you finish this challenge, resulting in you now having " + point + " points!" 

}    
}

function hi(m) {
m.style.backgroundColor = "rgba(0, 0, 0, 0.6)"
}
function moi(m) {
m.style.backgroundColor = "rgba(0, 0, 0, 0.3)"
}
Assing()