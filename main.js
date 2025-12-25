let one = document.getElementById("one")
let two = document.getElementById("two")
let thre = document.getElementById("thre")
let four = document.getElementById("four")
let fife = document.getElementById("fife")
let six = document.getElementById("six")
let seven = document.getElementById("seven")
let eght = document.getElementById("eght")
let nine = document.getElementById("nine")
let zero = document.getElementById("zero")
let text = document.getElementById("text")
let deleta = document.getElementById("delete")
let qosh = document.getElementById("qosh")
let bol = document.getElementById("bol")
let kopaytr = document.getElementById("kopaytr")
let ayir = document.getElementById("ayir")
let teng = document.getElementById("teng")

one.addEventListener("click",()=>{
    text.value = text.value +1
    tartib()
})
two.addEventListener("click",()=>{
    text.value = text.value +2
    tartib()
})
thre.addEventListener("click",()=>{
    text.value = text.value +3
    tartib()
})
four.addEventListener("click",()=>{
    text.value = text.value +4
    tartib()
})
fife.addEventListener("click",()=>{
    text.value = text.value +5
    tartib()
})
six.addEventListener("click",()=>{
    text.value = text.value +6
    tartib()
})
seven.addEventListener("click",()=>{
    text.value = text.value +7
    tartib()
})
eght.addEventListener("click",()=>{
    text.value = text.value +8
    tartib()
})
nine.addEventListener("click",()=>{
    text.value = text.value +9
    tartib()
})
zero.addEventListener("click",()=>{
    text.value = text.value + 0
    tartib()
})

deleta.addEventListener("click",()=>{
    text.value = ""
})

qosh.addEventListener("click",()=>{
    text.value += "+"
})
ayir.addEventListener("click",()=>{
    text.value += "-"
})
bol.addEventListener("click",()=>{
    text.value += "/"
})
kopaytr.addEventListener("click",()=>{
    text.value += "*"
})

teng.addEventListener("click",()=>{
    try {
        text.value = eval(text.value)
    } 
    catch{
        text.value = "error"
    }
})

function tartib (){
    if(text.value.length > 9){
        text.style.fontSize = "20px"
    }
    else{
        text.style.fontSize = "50px"
    }
}
tartib()
