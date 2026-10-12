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
    formulaire.reset();
    alert("Transaction ajoutés!");
  });
}

let tab = document.getElementById("tableau"); // Récup le tableau

let infosCategories = {
  logement: { emoji: "🏠", couleurTexte: "#a78bfa", couleurFond: "#a78bfa26" },
  alimentation: {
    emoji: "🥑",
    couleurTexte: "#fb923c",
    couleurFond: "#fb923c26",
  },
  etudes: { emoji: "📚", couleurTexte: "#b6f55a", couleurFond: "#b6f55a26" },
  transport: { emoji: "🚌", couleurTexte: "#38bdf8", couleurFond: "#38bdf826" },
  santé: { emoji: "💊", couleurTexte: "#34d399", couleurFond: "#34d39926" },
  loisir: { emoji: "🎮", couleurTexte: "#f472b6", couleurFond: "#f472b626" },
  autre: { emoji: "📦", couleurTexte: "#94a3b8", couleurFond: "#94a3b826" },
};

let infosParDefaut = {
  emoji: "📦",
  couleurTexte: "#94a3b8",
  couleurFond: "#94a3b826",
};

let moisAbreges = [
  "Jan.",
  "Fév.",
  "Mars",
  "Avr.",
  "Mai",
  "Juin",
  "Juil.",
  "Août",
  "Sep.",
  "Oct.",
  "Nov.",
  "Déc.",
];
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let filtreActif = "tous";

function trierParDate(tableau) {
  let copie = tableau.slice();
  copie.sort((a, b) => new Date(b.date) - new Date(a.date));
  return copie;
}
function formaterDate(texteDate, avecAnnee = true) {
  let d = new Date(texteDate + "T00:00:00");
  let resultat = d.getDate() + " " + moisAbreges[d.getMonth()];
  if (avecAnnee) {
    resultat = resultat + " " + d.getFullYear();
  }
  return resultat;
}

function formaterMontant(montant, type) {
  let montantFormate = Number(montant).toFixed(2).replace(".", ",") + " €";
  if (type === "depense") {
    montantFormate = "-" + montantFormate;
  } else if (type === "revenu") {
    montantFormate = "+" + montantFormate;
  }
  return montantFormate;
}

function creerBadgeCategorie(categorie) {
  let cle = categorie.toLowerCase();
  let infos = infosCategories[cle] || infosParDefaut;

  let badge = document.createElement("span");
  badge.className = "badge_categorie";
  badge.style.backgroundColor = infos.couleurFond;
  badge.style.color = infos.couleurTexte;
  badge.textContent =
    infos.emoji + " " + categorie.charAt(0).toUpperCase() + categorie.slice(1);

  return badge;
}
function creerBadgeType(type) {
  let badge = document.createElement("span");
  badge.className = "badge_type";
  if (type === "depense") {
    badge.style.backgroundColor = "#f04444";
    badge.style.color = "#ffffff";
    badge.textContent = "Dépense";
  } else if (type === "revenu") {
    badge.style.backgroundColor = "#b6f55a";
    badge.style.color = "#0f0f13";
    badge.textContent = "Revenu";
  }
  return badge;
}

function afficherTableau(filtre) {
  let corps = document.getElementById("tableau");
  corps.innerHTML = ""; // Vide le tableau avant de le remplir

  let liste = trierParDate(transactions);
  if (filtre !== "tous") {
    liste = liste.filter((transaction) => transaction.type === filtre);
  }

  for (let i = 0; i < liste.length; i++) {
    let transaction = liste[i];

    let ligne = corps.insertRow();
    let c1 = ligne.insertCell();
    let c2 = ligne.insertCell();
    let c3 = ligne.insertCell();
    let c4 = ligne.insertCell();
    let c5 = ligne.insertCell();

    c1.textContent = transaction.description;
    c2.appendChild(creerBadgeCategorie(transaction.categorie));
    c3.textContent = formaterDate(transaction.date);
    c4.appendChild(creerBadgeType(transaction.type));

    let spanMontant = document.createElement("span");
    spanMontant.textContent = formaterMontant(
      transaction.montant,
      transaction.type,
    );
    if (transaction.type === "revenu") {
      spanMontant.className = "montant_revenu";
    } else {
      spanMontant.className = "montant_depense";
    }
    c5.appendChild(spanMontant);
  }

  let compteur = document.getElementById("compteur");
  if (compteur) {
    compteur.textContent = liste.length;
  }
}
function activerFiltres() {
  let boutons = document.querySelectorAll(".btn_filtre");

  for (let b of boutons) {
    b.addEventListener("click", function () {
      for (let x of boutons) {
        x.classList.remove("actif");
      }

      b.classList.add("actif");
      filtreActif = b.dataset.filtre;
      afficherTableau(filtreActif);
    });
  }
}

if (document.getElementById("tableau")) {
  afficherTableau("tous");
  activerFiltres();
}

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

let pourcentageBudget = 0;
if (totalRevenus > 0) {
  pourcentageBudget = Math.round((totalDepenses / totalRevenus) * 100);
}
let largeurBarre = Math.min(pourcentageBudget, 100);

// navbar
let zoneSolde = document.getElementById("solde");
if (zoneSolde) {
  zoneSolde.innerHTML =
    "<p>Solde du mois</p>" +
    "<h2>" +
    solde.toFixed(2) +
    " €</h2>" +
    '<div class="budget_haut"><span>Budget</span><span>' +
    pourcentageBudget +
    "%</span></div>" +
    '<div class="budget_fond"><div class="budget_barre" style="width:' +
    largeurBarre +
    '%"></div></div>';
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
  if (solde < 0) {
    carteSolde.style.color = "#f04444";
  }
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
// Dépenses par catégorie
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
    nom.textContent = categorie.charAt(0).toUpperCase() + categorie.slice(1);

    let montant = document.createElement("span");
    montant.className = "montant_categorie";
    montant.textContent = total + "€";

    let fondBarre = document.createElement("div");
    fondBarre.className = "fond_barre";

    let barre = document.createElement("div");
    barre.className = "barre";
    barre.style.width = pourcentage + "%";
    let infosBarre = infosCategories[categorie.toLowerCase()] || infosParDefaut;
    barre.style.background = infosBarre.couleurTexte;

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

// Transactions récentes
let zoneRecentes = document.getElementById("transactions_recentes");

if (zoneRecentes) {
  let recentes = trierParDate(transactions).slice(0, 5);

  if (recentes.length === 0) {
    let vide = document.createElement("p");
    vide.textContent = "Aucune transaction";
    zoneRecentes.appendChild(vide);
  }

  for (let t of recentes) {
    let cle = (t.categorie || "").toLowerCase();
    let infosCat = infosCategories[cle] || infosParDefaut;

    let ligneRecente = document.createElement("div");
    ligneRecente.className = "ligne_recente";

    let iconeRecente = document.createElement("div");
    iconeRecente.className = "icone_recente";
    iconeRecente.textContent = infosCat.emoji;
    iconeRecente.style.backgroundColor = infosCat.couleurFond;

    let texteRecent = document.createElement("div");
    texteRecent.className = "texte_recent";

    let descriptionRecente = document.createElement("span");
    descriptionRecente.className = "description_recente";
    descriptionRecente.textContent = t.description;

    let dateRecente = document.createElement("span");
    dateRecente.className = "date_recente";
    dateRecente.textContent = formaterDate(t.date, false);

    let montantRecent = document.createElement("span");
    montantRecent.textContent = formaterMontant(t.montant, t.type);
    if (t.type === "revenu") {
      montantRecent.className = "montant_revenu";
    } else {
      montantRecent.className = "montant_depense";
    }

    texteRecent.appendChild(descriptionRecente);
    texteRecent.appendChild(dateRecente);

    ligneRecente.appendChild(iconeRecente);
    ligneRecente.appendChild(texteRecent);
    ligneRecente.appendChild(montantRecent);

    zoneRecentes.appendChild(ligneRecente);
  }
}
