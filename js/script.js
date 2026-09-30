let formulaire = document.getElementById("formulaire"); // Récup le formulaire

if (formulaire) {
  formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    let donnees = new FormData(formulaire); // récup les données du formulaire

    let transaction = {
      montant: donnees.get("montant"),
      description: donnees.get("description"),
      categorie: donnees.get("catégorie"),
      type: donnees.get("type"),
      date: donnees.get("date"),
    };

    // Récupère les anciennes transactions
    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    // Ajoute la nouvelle transaction au tableau
    transactions.push(transaction);

    // Enregistre toutes les transactions
    let transactionsJSON = JSON.stringify(transactions);
    localStorage.setItem("transactions", transactionsJSON);
  });
}

let tab = document.getElementById("tableau"); // Récup le tableau

if (tab) {
  function tab_transaction() {
    // Récup toutes les transactions
    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    // boucle qui parcourt toutes les transactions
    for (let i = 0; i < transactions.length; i++) {
      let transaction2 = transactions[i];

      let newRow = tab.insertRow(); // Crée une nouvelle ligne

      // Création des 5 cellules
      let description = newRow.insertCell();
      let categorie = newRow.insertCell();
      let date = newRow.insertCell();
      let type = newRow.insertCell();
      let montant = newRow.insertCell();

      // Met les info dans les cellules
      description.textContent = transaction2.description;
      categorie.textContent = transaction2.categorie;
      date.textContent = transaction2.date;
      type.textContent = transaction2.type;
      montant.textContent = transaction2.montant;
    }
  }

  tab_transaction();
}

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let totalRevenus = 0;
let totalDepenses = 0;

for (let i = 0; i < transactions.length; i++) {
  let transaction2 = transactions[i];
  let montant = Number(transaction2.montant);

  if (transaction2.type === "revenu") {
    totalRevenus = totalRevenus + montant;
  } else if (transaction2.type === "depense") {
    totalDepenses = totalDepenses + montant;
  }
}

let solde = totalRevenus - totalDepenses;

// navbar
let zoneSolde = document.getElementById("solde");
if (zoneSolde) {
  zoneSolde.innerHTML =
    "<p>Solde du mois</p><h2>" + solde.toFixed(2) + " €</h2>";
}
//Carte
let carteRevenus = document.getElementById("revenu-total");
if (carteRevenus) {
  carteRevenus.textContent = totalRevenus.toFixed(2) + " €";
}

let carteDepenses = document.getElementById("depense-total");
if (carteDepenses) {
  carteDepenses.textContent = totalDepenses.toFixed(2) + " €";
}

let carteSolde = document.getElementById("solde-total");
if (carteSolde) {
  carteSolde.textContent = solde.toFixed(2) + " €";
}
// Apercu dépense

let apercu_depense = document.getElementById("apercu_depense");
let totaux = {};

for (let i = 0; i < transactions.length; i++) {
  let transaction = transactions[i];
  if (transaction.type === "depense") {
    let categorie = transaction.categorie;
    let montant = Number(transaction.montant);

    if (typeof totaux[categorie] === "undefined") totaux[categorie] = 0;

    totaux[categorie] = totaux[categorie] + montant;
  }
}
console.log(totaux);
let liste = Object.entries(totaux);
liste.sort((a, b) => b[1] - a[1]);

console.log(liste);

for (let [categorie, total] of liste) {
  let pourcentage = Math.round((total / totalDepenses) * 100);
  console.log(pourcentage);
}
