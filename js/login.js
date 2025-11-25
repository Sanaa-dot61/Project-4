const loginForm = document.querySelector("form");

loginForm.addEventListener("submit", function(e){
    e.preventDefault();
    const email = loginForm.querySelector('input[type="email"]').value;
    const password = loginForm.querySelector('input[type="password"]').value;
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email);
    if(user){
        if(user.password === password){
            localStorage.setItem("loggedInUser", user.firstName);
            window.location.href = "../index.html";
        } else {
            alert("Password incorrect!");
        }
    } else {
        alert("You need to register first!");
        window.location.href = "register.html";
    }
});