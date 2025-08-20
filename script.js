document.getElementById("contactForm").addEventListener("submit", function(event) {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const errors = [];

  if (name === "") {
    errors.push("Name is required.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errors.push("Invalid email format.");
  }

  if (message === "") {
    errors.push("Message is required.");
  }

  const errorDiv = document.getElementById("formErrors");
  errorDiv.innerHTML = "";

  if (errors.length > 0) {
    event.preventDefault();
    errors.forEach(err => {
      const p = document.createElement("p");
      p.textContent = err;
      errorDiv.appendChild(p);
    });
  }
});