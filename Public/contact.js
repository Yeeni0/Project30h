

const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

   
    if (!name || !email || !message) {
      alert("Merci de remplir tous les champs.");
      return;
    }

    
    alert("Votre message a bien été envoyé ! ");

    
    form.reset();
  });
}