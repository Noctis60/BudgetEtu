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

let depense_categorie = document.getElementById("depense_categorie");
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

let couleurs = {
  logement: "#a78bfa",
  alimentation: "#fb923c",
  etudes: "#b6f55a",
  transport: "#38bdf8",
  santé: "#34d399",
  loisir: "#f472b6",
  autre: "#94a3b8",
};

if (depense_categorie) {
  for (let [categorie, total] of liste) {
    let pourcentage = Math.round((total / totalDepenses) * 100);

    let ligne = document.createElement("div");
    ligne.className = "ligne_categorie";

    let infos = document.createElement("div");
    infos.className = "infos_categorie";

    let haut = document.createElement("div");
    haut.className = "haut_categorie";

    let nom = document.createElement("span");
    nom.className = "nom_categorie";
    nom.textContent = categorie;

    let montant = document.createElement("span");
    montant.className = "montant_categorie";
    montant.textContent = total + "€";

    let fondBarre = document.createElement("div");
    fondBarre.className = "fond_barre";

    let barre = document.createElement("div");
    barre.className = "barre";
    barre.style.width = pourcentage + "%";
    barre.style.background = couleurs[categorie];

    let pourcentageTexte = document.createElement("span");
    pourcentageTexte.className = "pourcentage_categorie";
    pourcentageTexte.textContent = pourcentage + "%";

    haut.appendChild(nom);
    haut.appendChild(montant);

    fondBarre.appendChild(barre);

    infos.appendChild(haut);
    infos.appendChild(fondBarre);

    ligne.appendChild(infos);
    ligne.appendChild(pourcentageTexte);

    depense_categorie.appendChild(ligne);
  }
}
