let button = document.getElementById("clicker")
let counter = document.getElementById("click")
let num = 0
function clicked(){
  button.innerHTML = "CLICKED!"
  num ++
  counter.innerHTML = `${num}`
}