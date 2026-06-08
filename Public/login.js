
let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("login-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Email ou mot de passe incorrect.");
    return;
  }

 
  localStorage.setItem("loggedUser", JSON.stringify(user));

  alert("Connexion réussie !");
  window.location.href = "account.html"; 
});