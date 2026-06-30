let user = JSON.parse(localStorage.getItem("currentUser"));
if (!user) {
    alert("Please login first");
    window.location.href = "index.html";
}


let balanceEl = document.querySelector("#balance");
let accEl = document.querySelector("#account");
let transEl = document.querySelector("#transaction");

let depositBtn = document.querySelector(".deposit-btn");
let withdrawBtn = document.querySelector(".withdraw-btn");

let depositInput = document.querySelectorAll("input")[0];
let withdrawInput = document.querySelectorAll("input")[1];

function render(){
balanceEl.innerText = user.balance;
accEl.innerText = user.accountNo;
   transEl.innerText = user.transactions.length;
}
render();
 function update(){
    localStorage.setItem("currentUser",JSON.stringify(user));
        let users = JSON.parse(localStorage.getItem("users")) || [];

    let index = users.findIndex(u => u.accountNo === user.accountNo);
//findIndex() searches an array and returns the index (position) of the first element that matches the condition.
    if (index !== -1) {
        users[index] = user;
        localStorage.setItem("users", JSON.stringify(users));
    }

 }


depositBtn.addEventListener("click", () => {
   
    let amount = Number(depositInput.value);
    if (amount <= 0) {
        alert("Enter valid amount");
        return;
    }
     let enteredPassword = prompt("Enter your password");
if(enteredPassword===user.password){
        
    user.balance += amount;

    user.transactions.push({
        type: "Deposit",  
        amount: amount,
        date: new Date().toLocaleString()
    
    });

    update();
    render();
     depositInput.value = "";
}
else{
    alert("incorrect password");
}
   
});


withdrawBtn.addEventListener("click", () => {

    let amount = Number(withdrawInput.value);

    if (amount <= 0 || amount > user.balance) {
        alert("Invalid amount or insufficient balance");
        return;
    }
 let enteredPassword = prompt("Enter your password");
if(enteredPassword===user.password){
    user.balance -= amount;

    user.transactions.push({
        type: "Withdraw",
        amount: amount,
        date: new Date().toLocaleString()
    });

    update();
    render();
     withdrawInput.value = "";
}
else{
    alert("incorrect password");
}
 
   
});
function logout(){
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

function showHistory(){
    let historyList=document.getElementById("history-list");
    historyList.innerHTML="";
    if (user.transactions.length === 0) {
        historyList.innerHTML = "<p>No Transactions Yet</p>";
        return;
    }
    user.transactions.forEach((t)=>{
        historyList.innerHTML+= `
            <div class="transaction">
                <p><b>${t.type}</b></p>
                <p>₹${t.amount}</p>
                <p>${t.date}</p>
            </div>
            <hr>
        `;
    });
}//hr mtlb horizontal rule