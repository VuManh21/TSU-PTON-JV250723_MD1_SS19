let formInput = document.getElementById("form");
let emailInput = document.getElementById("email-input");
let passwordInput = document.getElementById("password-input");
let noteInput = document.getElementById("message"); // div để hiển thị thông báo

formInput.addEventListener("submit", signUp);

function signUp(e) {
    e.preventDefault();

    let email = emailInput.value.trim();
    let password = passwordInput.value.trim();
    let users = JSON.parse(localStorage.getItem("users")) || [];

    noteInput.innerText = "";
    noteInput.style.color = "red";

    if (!email || !password) {
        noteInput.innerText = "Bạn chưa điền đầy đủ thông tin";
        return;
    }
    let user = users.find(u => u.email === email);

    if (!user) {
        noteInput.innerText = "Email của bạn đúng hoặc chưa được đăng ký!";
    } else if (user.password !== password) {
        noteInput.innerText = "Mật khẩu của bạn bị sai";
    } else {
       alert("Bạn đã đăng nhập thành công");


       // lưu trữ thông tin tài khoản đang đăng nhập 
       
       localStorage.setItem("userlogined",JSON.stringify(user));

        
            window.location.href = "/PROJECT/PAGES/dashbroad.html";
       
    }

    console.log("Email:", email);
    console.log("Password:", password);
}

