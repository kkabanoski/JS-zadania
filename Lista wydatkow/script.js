
const nameInput = document.getElementById("name")
const priceInput = document.getElementById("price")
const categoryInput = document.getElementById("category")
const addButton = document.getElementById("addButton")
const expenseList = document.getElementById("expenseList")
const total = document.getElementById("total")
const filter = document.getElementById("filter")
let expenses = []

addButton.addEventListener("click", () => {

    let expenseName = nameInput.value
    let expensePrice = priceInput.value
    let expenseCategory = categoryInput.value

    let expense = {
        name: expenseName,
        price: Number(expensePrice),
        category: expenseCategory
    }

    expenses.push(expense)



    total.textContent = Number(total.textContent) + expense.price

    nameInput.value = ""
    priceInput.value = ""

    renderAll()

});

function renderAll() {
    expenseList.textContent = ""
    for (let i = 0; i < expenses.length; i++){
     let li = document.createElement("li")

      li.textContent = `${expenses[i].name} - ${expenses[i].price} zł - ${expenses[i].category} `

    let deleteButton = document.createElement("button")
    deleteButton.textContent = "Usuń"

    deleteButton.addEventListener("click", () => {

    expenses.splice(expenses.indexOf(expense), 1)

    li.remove()

    total.textContent = 0

    for (let i = 0; i < expenses.length; i++) {
    total.textContent = Number(total.textContent) + expenses[i].price
          }

      })

      li.appendChild(deleteButton)
      expenseList.appendChild(li)
    }
}


filter.addEventListener("change", () => {

    expenseList.innerHTML = ""

        for (let i = 0; i < expenses.length; i++) {
            
            if ( expenses[i].category == filter.value) {
                
                let li = document.createElement("li")
                
                li.textContent = `${expenses[i].name} - ${expenses[i].price} zł - ${expenses[i].category} `
                
                let deleteButton = document.createElement("button")
                deleteButton.textContent = "Usuń"
                
                deleteButton.addEventListener("click", () => {
                    
                    expenses.splice(i, 1)
                    
                    li.remove()
                    
                    total.textContent = 0
                    for (let j = 0; j < expenses.length; j++) {
                        total.textContent = Number(total.textContent) + expenses[j].price
                    }
                    
                })
                
                li.appendChild(deleteButton)
                expenseList.appendChild(li)
                
            }
        }

    }
);
