# BudgetEtu

## Présentation

> "Un pays incapable de nourrir ses étudiants qui vont à l’université ne mérite pas grand respect." Jean-Luc Mélenchon

Le site BudgetEtu à été principalement créer pour acompagner les étudiants dans la gestion de leur budget. En effets selon l'enquête annuelle de l'UNEF, le coût de la vie étudiante à augmenté de 1,66 % en 2026, portant le reste à charge mensuel moyen à 1 300 € par étudiant (soit 74 € de plus par mois qu'en 2025). Bien gérer son budget devient donc primordial pour un étudiant.

## Fonctionnalites

Les principale fonctionnalites de BudgetEtu sont :

- Aperçu: Cette page affiche le **solde** le **total des revenues** et le **total des dépenses**. Elle permet également de voir les différentes **dépense par catégorie** ainsi que les _5 dernière transactions_.

- Transaction: Cette page affiche un tableau de toute les transactions trié de la plus récente à la plus ancienne. Il ya également des boutons qui permette de filtré le tableau, en affichant que les revenues ou que les dépenses.

- Ajouter: Cette page permet a l'utilisateur d'entrer a l'aide d'un formulaire ses revenue ou dépense, qui seront enregistrer puis retranscri dans le tableau de la page transaction.

## Technologies utilisées

| Technologie | Rôle dans le projet                                                                                                                                                                |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HTML        | Le HTML est le squelette du projets c'est sur lui que ce base le JavaScript et le CSS.                                                                                             |
| CSS         | Le CSS a permi la mise en page du projets avec notemment un style unifier des trois pages qui partage un seule meme fichier CSS.                                                   |
| JavaScript  | Le JavaScript était indispensable au projets car c'est lui qui a permis de le rendre dynamique avec le stockage des données, le tableau des transaction, le calcul du solde etc... |

## Installation

1. BudgetEtu est disponible sur Github la première étape est de se rendre au lien suivant [cliquer ici](https://github.com/Noctis60/BudgetEtu).

2. Ensuite télécharger le projets depuis votre terminal grace au lien.

3. Ouvrer index.html

## Utilisation

### Structure du projet

```
BudgetÉtu/
├── index.html
├── README.md
├── pages.html/
│   ├── ajouter.html
│   └── transaction.html
├── assets/
│   ├── css/
│   │   └── style.css
│    ── image.svg/
│       ├── logo.svg
│       ├── logement.svg
│       ├── alimentation.svg
│       ├── transport.svg
│       ├── loisirs.svg
│       ├── etudes.svg
│       ├── sante.svg
│       └── autre.svg
│
│
└── js/
    └── script.js
```

---

### Exemple de code

```javascript
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
```

Ces grace a ce code que l'on peut stocker les données des revenus et dépense tout en résistant au rechargement de la page et à la fermeture du navigateur.

## Feuille de route

- [x] Toute les page sont fonctionnels
- [x] Le site est responsive
- [ ] Le desing du site est homogène
- [ ] Page de conexion utilisateur
- [ ] Page d'objectif d'épargne

---

## Ressources

- [Documentation MDN](https://developer.mozilla.org/fr/)
