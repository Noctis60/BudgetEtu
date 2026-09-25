let formulaire = document.getElementById("formulaire"); // Récup le formulaire

if (formulaire) {
  formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    let donnees = new FormData(formulaire); // récup les donnée du formulaire

    let transaction = {
      montant: donnees.get("montant"), //Dans un objet, on utilise : pour associer une propriété à sa valeur.
      description: donnees.get("description"),
      categorie: donnees.get("categorie"),
      type: donnees.get("type"),
      date: donnees.get("date"),
    };

    let transactionJSON = JSON.stringify(transaction);
    localStorage.setItem("transaction", transactionJSON);
  });
}

let tab = document.getElementById("tableau"); //récup le tableau
if (tab) {
  function tab_transaction() {
    let transaction2 = JSON.parse(localStorage.getItem("transaction"));

    if (transaction2) {
      let newRow = tab.insertRow();

      let description = newRow.insertCell();
      let categorie = newRow.insertCell();
      let date = newRow.insertCell();
      let type = newRow.insertCell();
      let montant = newRow.insertCell();

      description.textContent = transaction2.description;
      categorie.textContent = transaction2.categorie;
      date.textContent = transaction2.date;
      type.textContent = transaction2.type;
      montant.textContent = transaction2.montant;
    }
  }

  tab_transaction();
}
