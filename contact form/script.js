document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();
    let msg = document.getElementById("msg");

    let nameRegex = /^[A-Za-z\s]+$/;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phoneRegex = /^[0-9]+$/;

    if (!name || !nameRegex.test(name)) {
        msg.style.color = "red";
        msg.textContent = "Please enter a valid name (letters only).";
        return;
    }

    if (!email || !emailRegex.test(email)) {
        msg.style.color = "red";
        msg.textContent = "Please enter a valid email.";
        return;
    }

    if (!phone || !phoneRegex.test(phone)) {
        msg.style.color = "red";
        msg.textContent = "Please enter a valid phone number.";
        return;
    }

    if (!message) {
        msg.style.color = "red";
        msg.textContent = "Message cannot be empty.";
        return;
    }

    msg.style.color = "green";
    msg.textContent = "Message sent successfully!";
    alert("Thank you! Your message has been submitted.");

    document.getElementById("contactForm").reset();
});
