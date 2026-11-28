/*
 * Ordonnances à erreurs (exemples fictifs). Chaque morceau de texte peut avoir une erreur "e" (son explication).
 * "ageMois" : ancienneté de la date affichée, en mois.
 */
window.GUIDE = window.GUIDE || {};
GUIDE.ordonnances = [
  {
    "id": "ordonnance-1",
    "titre": "L'ordonnance de l'enfant",
    "contexte": "Une maman présente cette ordonnance pour son fils de 3 ans.",
    "ageMois": 4,
    "medecin": [
      {
        "t": "Dr Paul Lemoine (nom fictif)"
      },
      {
        "t": "Médecin généraliste"
      },
      {
        "t": "RPPS 10000000000"
      },
      {
        "t": "12 rue des Lilas, 92400 Courbevoie"
      }
    ],
    "patient": [
      {
        "t": "Lucas Martin, 3 ans"
      },
      {
        "t": "Poids : non indiqué",
        "e": "Pour un enfant, le poids est indispensable pour vérifier que la dose est adaptée."
      }
    ],
    "dateErreur": "L'ordonnance date de plus de 3 mois : pour un antibiotique (liste I), une première délivrance n'est possible que sur une ordonnance de moins de 3 mois.",
    "lignes": [
      [
        {
          "t": "Amoxicilline 250 mg/5 ml, suspension buvable"
        }
      ],
      [
        {
          "t": "1 dose-poids matin, midi et soir pendant 6 jours"
        }
      ],
      [
        {
          "t": "Paracétamol sirop enfant : 1 dose-poids si fièvre, toutes les 6 heures"
        }
      ]
    ],
    "signature": {
      "t": "(pas de signature)",
      "e": "La signature du médecin est obligatoire : sans elle, l'ordonnance n'est pas valable."
    }
  },
  {
    "id": "ordonnance-2",
    "titre": "L'ordonnance de l'adulte",
    "contexte": "Un homme de 70 ans présente son ordonnance.",
    "ageMois": 0,
    "medecin": [
      {
        "t": "Dr Claire Bernard (nom fictif)"
      },
      {
        "t": "Médecin généraliste"
      },
      {
        "t": "RPPS 10000000001"
      },
      {
        "t": "5 avenue de la Paix, 92400 Courbevoie"
      }
    ],
    "patient": [
      {
        "t": "Henri Dubois, 70 ans"
      }
    ],
    "lignes": [
      [
        {
          "t": "Eliquis 5 mg : 1 comprimé matin et soir"
        }
      ],
      [
        {
          "t": "Ibuprofène 400 mg : 1 comprimé 3 fois par jour pendant 5 jours",
          "e": "Interaction : un AINS (ibuprofène) avec un anticoagulant (Eliquis) augmente fortement le risque de saignement. À montrer au pharmacien."
        }
      ],
      [
        {
          "t": "Paracétamol 1 g : 2 comprimés 4 fois par jour",
          "e": "Posologie anormale : 2 g par prise et 8 g par jour, c'est bien au-dessus du maximum de 4 g par jour. Ne jamais corriger soi-même : pharmacien."
        }
      ],
      [
        {
          "t": "Doliprane 1000 mg « non substituable »",
          "e": "Mention non valable : « non substituable » doit être écrit à la main et justifié (MTE, EFG ou CIF)."
        }
      ]
    ],
    "signature": {
      "t": "Dr C. Bernard (signature)"
    }
  },
  {
    "id": "ordonnance-3",
    "titre": "L'ordonnance d'un antidouleur fort",
    "contexte": "Une femme de 55 ans présente cette ordonnance après une opération.",
    "ageMois": 0,
    "papier": {
      "t": "Ordonnance simple (non sécurisée)",
      "e": "Un stupéfiant comme l'oxycodone doit être prescrit sur une ordonnance sécurisée."
    },
    "medecin": [
      {
        "t": "Dr Marc Petit (nom fictif)"
      },
      {
        "t": "Chirurgien orthopédiste"
      },
      {
        "t": "RPPS 10000000002"
      },
      {
        "t": "Clinique du Parc, 92400 Courbevoie"
      }
    ],
    "patient": [
      {
        "t": "Sophie Laurent, 55 ans"
      }
    ],
    "lignes": [
      [
        {
          "t": "Oxycodone 10 mg LP : 1 comprimé matin et soir"
        }
      ],
      [
        {
          "t": "Quantité : 60 comprimés",
          "e": "Pour un stupéfiant, les quantités doivent être écrites en toutes lettres."
        }
      ],
      [
        {
          "t": "Durée : 2 mois",
          "e": "Un stupéfiant ne peut pas être prescrit pour plus de 28 jours (souvent moins)."
        }
      ],
      [
        {
          "t": "Paracétamol 1 g : 1 comprimé jusqu'à 3 fois par jour"
        }
      ]
    ],
    "signature": {
      "t": "Dr M. Petit (signature)"
    }
  }
];
