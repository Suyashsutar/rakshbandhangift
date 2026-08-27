function login() {

    const userId = document.getElementById("userId").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (userId === "1234" && password === "1234") {

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("wishPage").style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } else {

        error.innerText = "❌ Incorrect ID or Password. Please try again.";

    }
}


function showMessage() {

    const message = document.getElementById("message");

    message.style.display = "block";

    message.scrollIntoView({
        behavior: "smooth"
    });
}


function logout() {

    document.getElementById("wishPage").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";

    document.getElementById("userId").value = "";
    document.getElementById("password").value = "";
    document.getElementById("error").innerText = "";

}