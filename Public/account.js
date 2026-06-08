
const user = JSON.parse(localStorage.getItem("loggedUser"));

if (!user) {
  alert("Vous devez être connecté pour accéder à cette page.");
  window.location.href = "login.html";
}

document.getElementById("account-info").innerHTML = `
  <h2>Bonjour ${user.name} !</h2>
  <p>Email : ${user.email}</p>
  <p>Bienvenue dans votre espace client.</p>
`;

document.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("loggedUser");
  alert("Déconnecté !");
  window.location.href = "index.html";
});