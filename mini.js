let emailInput = document.getElementById("emailInput")
let passInput = document.getElementById("passInput")
let passInputAgain = document.getElementById("passInputAgain")
let addBtn = document.getElementById("addBtn")

let user = [];
function renderUser() {
    emailInput.innerHTML = ""
}
function addUser() {
    let value = emailInput.value.trim();
    if (value === "") {
        error.textContent = "Không được để trống thông tin!";
        return;
    }

    error.textContent = "";
    user.push(value);
    renderUser();

    emailInput.value = "";
    emailInput.focus();
}
addBtn.addEventListener("click", addUser);
renderUser()