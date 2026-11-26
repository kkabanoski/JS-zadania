const nameInput = document.getElementById('name-input')
const priceInput = document.getElementById('price-input')
const categoryInput = document.getElementById('category-input')
const sumEl = document.getElementById('sum-el')
const addBtn = document.getElementById('add-btn')
let wydatki = []

addBtn.addEventListener("click", () => {
    const wydatek = {
        nazwa: nameInput.value,
        kwota: Number(priceInput.value),
        kategoria: categoryInput.value
    }
    wydatki.push(wydatek)
    
    nameInput.value = null
    priceInput.value = null
    categoryInput.value = null
    console.log(wydatki)
    sum()
})

function sum(){
    let suma = 0 
    for (let i = 0; i < wydatki.length; i++){
        suma += wydatki[i].kwota

    }
    sumEl.innerHTML = suma
    console.log(suma)
}

function addToList(){
    
}