const addBtn = document.getElementById("add-btn")
let ul = document.querySelector("ul")
let items = ["Wyprowadzić psa","Gimnastyka","zakupy","Spacer z kumplem","Odrabianie lekcji z młodszą siostrą","Projekt na geografię"]
addBtn.addEventListener("click", function(){
    const addInput = document.querySelector("#add-input")
    items.push(addInput.value)
    addInput.value = ""
    rednerList()   
})
function rednerList(){
    ul.innerHTML = ""
    for (let i = 0; i < items.length; i++){
        const li = document.createElement("li")
        li.innerText = items[i]
        const button = document.createElement("button")
    
        button.innerText = "Wykonane"
        button.addEventListener("click", () => {
            li.style.textDecoration = "line-through"
        })
        li.appendChild(button)
        ul.appendChild(li)

    }
}
rednerList()
