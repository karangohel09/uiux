
document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let message = document.getElementById("message");

    if (name == "" || email == "" || mobile == "" || password == "" || confirmPassword == "") {
        message.style.color = "red";
        message.innerHTML = "Please fill all fields!";
    }

    else if (!/^[0-9]{10}$/.test(mobile)) {
        message.style.color = "red";
        message.innerHTML = "Enter valid 10 digit mobile number!";
    }

    else if (password.length < 6) {
        message.style.color = "red";
        message.innerHTML = "Password must be at least 6 characters!";
    }

    else if (password != confirmPassword) {
        message.style.color = "red";
        message.innerHTML = "Password does not match!";
    }

    else {
        message.style.color = "green";
        message.innerHTML = "Registration Successful!";
        
        document.getElementById("registerForm").reset();
    }

});
