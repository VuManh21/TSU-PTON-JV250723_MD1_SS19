let formInput = document.getElementById("form");
let emailInput = document.getElementById("email-input");
let nameInput = document.getElementById("Username-input");
let passwordInput = document.getElementById("password-input");
let noteInput = document.getElementById("message");

formInput.addEventListener("submit", signUp);

function signUp(e) {
    e.preventDefault();

    let email = emailInput.value.trim();
    let username = nameInput.value.trim();
    let password = passwordInput.value.trim();

    noteInput.style.color = "red";
    noteInput.innerText = "";


    if (!email || !username || !password) {
        noteInput.innerText = "Bạn chưa điền  đầy đủ thông tin";
        return;
    }
    if (!email.includes("@")) {
        noteInput.innerText = "Email phải bao gồm @";
        return;
    }
    if (password.length < 8) {
        noteInput.innerText = "Mật khẩu phải nhiều hơn 8 ký tự";
        return;
    }
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({
        id:users.length > 0 ? users[users.length - 1].id + 1 : 1,
        email,
        username,
        password,
        role: users.length === 0 ? "ADMIN" : "USER",
        birthday: "",
        status: users.length === 0 ? "ACTIVE" : "DEACTIVE",
    });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Bạn đã tạo tài khoản thành công!");
   

}
