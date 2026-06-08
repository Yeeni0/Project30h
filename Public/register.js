
let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("register-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  
  const exists = users.find(u => u.email === email);

  if (exists) {
    alert("Un compte avec cet email existe déjà.");
    return;
  }

  
  const newUser = { name, email, password };
  users.push(newUser);

 
  localStorage.setItem("users", JSON.stringify(users));

  alert("Compte créé avec succès !");
  window.location.href = "login.html";
});