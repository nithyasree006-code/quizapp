function login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;

    if (email === "" || password === "") {
        document.getElementById("message").innerText =
            "Please enter email and password";

        return;
    }

    if (role === "admin") {
        window.location.href = "admin.html";
    } 
    else {
        window.location.href = "student.html";
    }
}