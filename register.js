function validateForm() {

    var fname = document.getElementById("fname").value.trim();
    var lname = document.getElementById("lname").value.trim();
    var address = document.getElementById("address").value.trim();
    var password = document.getElementById("password").value;
    var email = document.getElementById("email").value.trim();
    var mobile = document.getElementById("mobile").value.trim();

    if (fname.length < 6) {
        alert("First Name must be at least 6 characters");
        return false;
    }

    if (lname === "" || address === "") {
        alert("Last Name and Address required");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }

    var mobilePattern = /^[0-9]{10}$/;
    if (!mobile.match(mobilePattern)) {
        alert("Mobile must be 10 digits");
        return false;
    }

    alert("Registration Successful!");

    // ✅ REDIRECT
    window.location.href = "index.html";

    return false;
}
