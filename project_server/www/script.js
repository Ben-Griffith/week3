document.getElementById("submitform").addEventListener("click", async function (e) {
    e.preventDefault();
    
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const messages = document.getElementById("messages");
    messages.innerHTML = ""

    const request = new Request('/api/login', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    })
    
    try {
        const response = await fetch(request);
        const data = await response.json();

        if (data.valid == true) {
            showMessage(messages, "Login was successful", "success");

            setTimeout(() => {
                window.location.href = "/account.html";
            }, 1000);
        } else {
            showMessage(messages, "Login failed: " + (data.message || "Unknown error"), "fail");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("An error occurred while logging in.");
    }
});

function showMessage(el, text, type) {
    el.textContent = text;
    el.classList.remove("success", "fail");
    el.classList.add(type);
    el.classList.add("show");

    // Wait 3 seconds, then fade
    setTimeout(() => {
        el.classList.remove("show");

        setTimeout(() => {
            el.textContent = "";
            el.classList.remove("success", "fail");
        }, 1000);
    }, 4000);
}