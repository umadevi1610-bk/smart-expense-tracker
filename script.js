let expenses = JSON.parse(localStorage.getItem("data")) || [];

function addExpense(){
    let title = document.getElementById("title").value;
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;

    if(title=="" || amount=="") return alert("Fill all fields");

    let expense = { title, amount, category };

    expenses.push(expense);
    localStorage.setItem("data", JSON.stringify(expenses));

    showExpenses();
}

function showExpenses(){
    let list = document.getElementById("list");
    list.innerHTML = "";
    let total = 0;

    expenses.forEach((e,i)=>{
        total += Number(e.amount);
        list.innerHTML += `
        <li>
            ${e.title} - ₹${e.amount} (${e.category})
            <button onclick="deleteExpense(${i})">❌</button>
        </li>`;
    });

    document.getElementById("total").innerText = total;
}

function deleteExpense(i){
    expenses.splice(i,1);
    localStorage.setItem("data", JSON.stringify(expenses));
    showExpenses();
}

showExpenses();
