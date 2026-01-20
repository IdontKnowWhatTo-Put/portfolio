let level = 1

let multilevel = false

const sleep = time => new Promise(resolve => setTimeout(resolve, time))  
const m = document.querySelectorAll(".bonkTile")

async function main() { 
m.forEach(m => {
    m.style.backgroundColor = "orchid"
});
if(level > 12) {
    multilevel = true
}
document.getElementById("popup").style.display = "none"
document.getElementById("level").innerHTML = "#" + level
document.getElementById("overlay").style.display = "block"
pushamaunt = -1
points = []
namelist1 = []
namelist2 = []
pushed = []
i = level
  while (i > 0) {
    while(true) {
            var1 = Math.floor(Math.random() * 12) + 1
            if(namelist1.includes(var1) == false) {
                namelist1.push(var1)
                break
    }
            else {
                if(multilevel == true) {
                    namelist2.push(var1)
                }
            }
}
    const var2 = document.getElementById(var1)
    var2.style.backgroundColor = "mediumorchid"
    pushed.push(var2.id)
    const task = new Promise((resolve, reject) => {
      setTimeout(() => {
        var2.style.background = "orchid"
        resolve()
      }, 1000)
    })
    await Promise.all([task, sleep(1000)])
    i--
  }
  namelist1 = []
  document.getElementById("overlay").style.display = "none"
  return(level, pushed)
}
let pushamaunt = -1
let  points = []
main()
//console.log(pushed)
function clicked(button) {
    pushamaunt++
    const l = document.getElementById(pushed[pushamaunt])
    if(button.target.id == pushed[pushamaunt] && multilevel == false) {
        l.style.backgroundColor = "green"
        points.push(true)
    }
    else {
        l.style.backgroundColor = "red"
        points.push(false)
    }
    if(points.length == level) {
        if(points.filter(num => num === true).length > points.filter(num => num === false).length) {
            level++
            win()
        }
        else {
            lose()
            level = 1
        }
    }
    return(points, pushamaunt, level)
}
function win() {

    document.getElementById("popup").style.display = "block"
    document.getElementById("popuptext").innerHTML = "Well done, you have won and shall progress to level " + level
}
function lose() {
    document.getElementById("popup").style.display = "block"
    document.getElementById("popuptext").innerHTML = "You did great, you even got to level " + level +  ", but even great heroes fall"
}