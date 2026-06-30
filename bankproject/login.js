function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveCurrentUser(user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
}

function login(){

let acc = document.querySelectorAll("input")[0].value;
let pass = document.querySelectorAll("input")[1].value;
let found=false;

let users = JSON.parse(localStorage.getItem("users")) || [];
for (let user of users) {

    if (user.accountNo === acc && user.password === pass) {
        found=true;
        localStorage.setItem("currentUser",JSON.stringify(user));
        alert("Login successful");
        window.location.href = "dashboard.html";
        break;
    }}
    if(!found){
        alert("invalid credentials");
    }
}

