
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}



function register() {

    let name = document.querySelectorAll("input")[0].value.trim();
    let email = document.querySelectorAll("input")[1].value.trim();
    let mobile = document.querySelectorAll("input")[2].value.trim();
    let password = document.querySelectorAll("input")[3].value;
    let confirm = document.querySelectorAll("input")[4].value;
    let deposit = Number(document.querySelectorAll("input")[5].value);

    
    if (
        name === "" ||
        email === "" ||
        mobile === "" ||
        password === "" ||
        confirm === "" ||
        document.querySelectorAll("input")[5].value === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match!");
        return;
    }

    let users = getUsers();
    let exists = users.find(user => user.email === email);
    
    

    if (exists) {
        alert("Email already registered!");
        return;
    }

    let newUser = {
        name: name,
        email: email,
        mobile: mobile,
        password: password,
        accountNo: "ACC" + Date.now(),
        balance: deposit,
        transactions: [
            {
                type: "Deposit",
                amount: deposit,
                date: new Date().toLocaleString()
            }
        ]
    };

    users.push(newUser);
    saveUsers(users);

    alert("Account Created Successfully!");
    alert(`This is your Account no. ${newUser.accountNo}`);
    window.location.href = "index.html";
}