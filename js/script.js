let formulaire = document.getElementById("formulaire"); // Récup le formulaire
formulaire.addEventListener("submit", function (event) {
  event.preventDefault();
  let donnees = new FormData(formulaire); // Recup les donnés du formulaire
});

function tab_transaction() {
  let tab = document.getElementById("tableau");
}
