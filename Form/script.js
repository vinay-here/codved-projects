const singleBtn = document.getElementById("singleBtn");
const siblingsBtn = document.getElementById("siblingsBtn");
const price = document.getElementById("price");
const form = document.getElementById("form");
const error = document.getElementById("error");

// Toggle pricing
singleBtn.onclick = () => {
  singleBtn.classList.add("active");
  siblingsBtn.classList.remove("active");
  price.textContent = "$360";
};

siblingsBtn.onclick = () => {
  siblingsBtn.classList.add("active");
  singleBtn.classList.remove("active");
  price.textContent = "$340";
};

// Validation
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const first = document.getElementById("firstName").value.trim();
  const last = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const confirmEmail = document.getElementById("confirmEmail").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!first || !last || !email || !confirmEmail || !phone) {
    error.textContent = "All fields are required!";
    return;
  }

  if (email !== confirmEmail) {
    error.textContent = "Emails do not match!";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    error.textContent = "Invalid email format!";
    return;
  }

  error.style.color = "green";
  error.textContent = "Registration Successful!";
});
