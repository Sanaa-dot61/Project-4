const registerForm = document.querySelector(".register-container");

registerForm.querySelector(".reg-btn").addEventListener("click", function(){
    const firstName = registerForm.querySelector('input[placeholder="Enter First Name"]').value;
    const lastName = registerForm.querySelector('input[placeholder="Enter Last Name"]').value;
    const email = registerForm.querySelector('input[placeholder="Enter Email"]').value;
    const password = registerForm.querySelector('input[placeholder="Enter Password"]').value;
    const confirmPassword = registerForm.querySelector('input[placeholder="Confirm Password"]').value;

    if(password !== confirmPassword){
        alert("Passwords do not match!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if(users.some(u => u.email === email)){
        alert("Email already registered!");
        return;
    }

    users.push({firstName, lastName, email, password});
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful! You can now log in.");
    window.location.href = "login.html";
});