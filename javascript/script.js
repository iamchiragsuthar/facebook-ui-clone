function loginUser() {

    // Get input values
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email == "chirag@gmail.com" && password == "1234") {
        // Redirect to success page
        window.location.href = "success.html";
    } else {
        alert("Wrong Credentials!!");
    }

    return false;
};