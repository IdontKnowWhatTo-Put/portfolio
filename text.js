
function text_gen(id, amount) {
    let text_list = []
    let insgesamt = 0
    function to_list(character, times) {
        for(i = times; i > 0; i--) {
            text_list.push(character)
        }
        insgesamt += times
        return(text_list, insgesamt)
    }

    to_list("a", 9)
    to_list("b", 1)
    to_list("c", 2)
    to_list("d", 4)
    to_list("e", 12)
    to_list("f", 2)
    to_list("g", 2)
    to_list("h", 6)
    to_list("i", 7)
    to_list("j", 1)
    to_list("k", 2)
    to_list("l", 4)
    to_list("m", 2)
    to_list("n", 7)
    to_list("o", 7)
    to_list("p", 1)
    to_list("q", 1)
    to_list("r", 6)
    to_list("s", 6)
    to_list("t", 9)
    to_list("u", 2)
    to_list("v", 1)
    to_list("w", 2)
    to_list("x", 1)
    to_list("y", 2)
    to_list("z", 1)

//console.log(insgesamt)

    let text = ""
    for(i = amount; i > 0; i--) {
        for(o = Math.floor(Math.random() * 50)+6; o > 0; o--){
            for(m = Math.floor(Math.random() * 5)+3; m > 0; m--){
                x = Math.floor(Math.random() * 100)
                text += text_list[x]
            }
        text += " "
        }
    text += "<br>"
    c = Math.floor(Math.random()*70)
//    console.log(c)
    if(c === 0) {
        text += "<br>"
        console.log(c)
    } 
    }
    console.log(text_list)
    document.getElementById(id).innerHTML = text
}
text_gen("textify", 50000)

