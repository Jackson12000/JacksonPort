// work.js
const form = document.getElementById("workForm");
const status = document.getElementById("status");


form.addEventListener("submit", function (e) {
e.preventDefault();


const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const message = document.getElementById("message").value.trim();


if (name === "" || email === "" || message === "") {
status.style.color = "red";
status.textContent = "Please fill all fields.";
return;
}


if (!email.includes("@") || !email.includes(".")) {
status.style.color = "red";
status.textContent = "Invalid email address.";
return;
}


status.style.color = "lightgreen";
status.textContent = "Feedback submitted successfully!";


form.reset();
});