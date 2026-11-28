/*
 * Simulateur de patient. Chaque question a un "type" : essentielle, utile ou inutile.
 * Chaque choix final a un "niveau" : bon, moyen ou mauvais.
 */
window.GUIDE = window.GUIDE || {};
GUIDE.simulations = [
  {
    "id": "gorge-gratte",
    "titre": "La gorge qui gratte",
    "fiche": "mal-de-gorge",
    "patient": "Une femme d'une trentaine d'années",
    "dit": "Bonjour, ça me gratte la gorge depuis ce matin. Vous auriez quelque chose ?",
    "questions": [
      {
        "q": "C'est pour vous ?",
        "r": "Oui, c'est pour moi. J'ai 32 ans.",
        "type": "essentielle"
      },
      {
        "q": "Depuis quand ?",
        "r": "Depuis ce matin, au réveil.",
        "type": "essentielle"
      },
      {
        "q": "Avez-vous de la fièvre ?",
        "r": "Non, pas du tout.",
        "type": "essentielle"
      },
      {
        "q": "Avez-vous mal quand vous avalez ?",
        "r": "Non, ça gratte juste, ça ne fait pas vraiment mal.",
        "type": "essentielle"
      },
      {
        "q": "Êtes-vous enceinte ou allaitez-vous ?",
        "r": "Non.",
        "type": "essentielle"
      },
      {
        "q": "Prenez-vous des médicaments en ce moment ?",
        "r": "Non, rien.",
        "type": "essentielle"
      },
      {
        "q": "Êtes-vous allergique au miel ou aux produits de la ruche ?",
        "r": "Non, aucune allergie.",
        "type": "utile"
      },
      {
        "q": "Avez-vous aussi le nez qui coule ou de la toux ?",
        "r": "Un peu le nez qui coule.",
        "type": "utile"
      },
      {
        "q": "Avez-vous une mutuelle ?",
        "r": "Euh… oui, pourquoi ?",
        "type": "inutile"
      },
      {
        "q": "Quel est votre groupe sanguin ?",
        "r": "Aucune idée…",
        "type": "inutile"
      }
    ],
    "choix": [
      {
        "texte": "Phytoxil Mal de gorge (pastilles adoucissantes), boire régulièrement",
        "niveau": "bon",
        "retour": "C'est le bon choix : gorge irritée sans vraie douleur ni fièvre, chez une adulte sans traitement. Un adoucissant suffit."
      },
      {
        "texte": "Strepsils Lidocaïne (anesthésique)",
        "niveau": "moyen",
        "retour": "Ce n'est pas faux, mais un anesthésique n'est utile que si elle a mal en avalant. Ici, un adoucissant est plus adapté."
      },
      {
        "texte": "De l'ibuprofène",
        "niveau": "mauvais",
        "retour": "Non : pas de douleur ni de fièvre, et les AINS sont à éviter en cas d'infection ORL."
      },
      {
        "texte": "Je passe la main au pharmacien",
        "niveau": "moyen",
        "retour": "Ce n'était pas nécessaire : aucun signe d'alerte. Mais en cas de doute, c'est toujours une bonne réaction."
      }
    ]
  },
  {
    "id": "gorge-enfant",
    "titre": "L'enfant qui a mal en avalant",
    "fiche": "mal-de-gorge",
    "patient": "Une maman avec son fils",
    "dit": "Mon fils a mal à la gorge, il pleure quand il avale. Vous avez un spray pour lui ?",
    "questions": [
      {
        "q": "Quel âge a-t-il ?",
        "r": "Il a 4 ans.",
        "type": "essentielle"
      },
      {
        "q": "A-t-il de la fièvre ?",
        "r": "Oui, 38,5 °C ce matin.",
        "type": "essentielle"
      },
      {
        "q": "Depuis quand ?",
        "r": "Depuis hier soir.",
        "type": "essentielle"
      },
      {
        "q": "Arrive-t-il à boire et à respirer normalement ?",
        "r": "Oui, il boit un peu, il respire bien.",
        "type": "essentielle"
      },
      {
        "q": "Prend-il un traitement ?",
        "r": "Non, rien.",
        "type": "utile"
      },
      {
        "q": "Est-il allergique à un médicament ?",
        "r": "Non.",
        "type": "utile"
      },
      {
        "q": "Il va à l'école ?",
        "r": "Oui, en moyenne section.",
        "type": "inutile"
      }
    ],
    "choix": [
      {
        "texte": "Je passe la main au pharmacien",
        "niveau": "bon",
        "retour": "Exactement : enfant de moins de 6 ans, avec de la fièvre. Le pharmacien évalue et oriente si besoin vers le médecin."
      },
      {
        "texte": "Colludol en spray",
        "niveau": "mauvais",
        "retour": "Non : Colludol est réservé aux plus de 6 ans, et la fièvre chez un jeune enfant nécessite l'avis du pharmacien."
      },
      {
        "texte": "Hexaspray (dès 30 mois)",
        "niveau": "moyen",
        "retour": "L'âge est bon, mais avec de la fièvre chez un enfant de 4 ans, il faut d'abord l'avis du pharmacien."
      },
      {
        "texte": "Strepsils Citron",
        "niveau": "mauvais",
        "retour": "Non : pastilles déconseillées avant 6 ans (risque de fausse route)."
      }
    ]
  },
  {
    "id": "toux-grasse",
    "titre": "La toux grasse",
    "fiche": "toux",
    "patient": "Un homme d'environ 45 ans",
    "dit": "Je tousse depuis quelques jours, ça m'encombre. Il me faudrait un sirop.",
    "questions": [
      {
        "q": "La toux est-elle sèche ou grasse : est-ce que vous crachez ?",
        "r": "Oui, je crache, c'est gras.",
        "type": "essentielle"
      },
      {
        "q": "Depuis quand ?",
        "r": "Ça fait 4 jours.",
        "type": "essentielle"
      },
      {
        "q": "Avez-vous de la fièvre ou du mal à respirer ?",
        "r": "Non, pas de fièvre, je respire bien.",
        "type": "essentielle"
      },
      {
        "q": "Avez-vous craché du sang ?",
        "r": "Non.",
        "type": "essentielle"
      },
      {
        "q": "Êtes-vous asthmatique ou avez-vous une maladie des poumons ?",
        "r": "Non.",
        "type": "essentielle"
      },
      {
        "q": "Prenez-vous des médicaments ?",
        "r": "Non, aucun.",
        "type": "essentielle"
      },
      {
        "q": "Avez-vous un ulcère de l'estomac ?",
        "r": "Non.",
        "type": "utile"
      },
      {
        "q": "Fumez-vous ?",
        "r": "Non, j'ai arrêté il y a 10 ans.",
        "type": "utile"
      },
      {
        "q": "Vous travaillez dans quoi ?",
        "r": "Je suis comptable.",
        "type": "inutile"
      }
    ],
    "choix": [
      {
        "texte": "Clarix Carbocistéine (mucolytique)",
        "niveau": "bon",
        "retour": "Bien vu : toux grasse chez un adulte sans signe d'alerte. Le mucolytique fluidifie les sécrétions."
      },
      {
        "texte": "Clarix Oxomémazine (antitussif)",
        "niveau": "mauvais",
        "retour": "Non : un antitussif bloque la toux. Pour une toux grasse, il faut laisser tousser."
      },
      {
        "texte": "Clarix Carbocistéine + Clarix Oxomémazine",
        "niveau": "mauvais",
        "retour": "Jamais : un mucolytique et un antitussif ensemble bloquent les sécrétions dans les bronches."
      },
      {
        "texte": "Je passe la main au pharmacien",
        "niveau": "moyen",
        "retour": "Pas indispensable ici, aucun signe d'alerte. Mais en cas de doute, c'est toujours une bonne réaction."
      }
    ]
  },
  {
    "id": "toux-tension",
    "titre": "La toux qui ne passe pas",
    "fiche": "toux",
    "patient": "Une femme d'une soixantaine d'années",
    "dit": "J'ai une toux sèche qui ne me lâche pas, vous auriez un sirop ?",
    "questions": [
      {
        "q": "Depuis quand toussez-vous ?",
        "r": "Oh, ça fait au moins 5 semaines.",
        "type": "essentielle"
      },
      {
        "q": "Prenez-vous des médicaments ?",
        "r": "Oui, du ramipril pour la tension, depuis 2 mois.",
        "type": "essentielle"
      },
      {
        "q": "Avez-vous de la fièvre ou du mal à respirer ?",
        "r": "Non.",
        "type": "essentielle"
      },
      {
        "q": "La toux est-elle sèche ou grasse ?",
        "r": "Sèche, ça gratte.",
        "type": "essentielle"
      },
      {
        "q": "Fumez-vous ?",
        "r": "Non.",
        "type": "utile"
      },
      {
        "q": "Avez-vous un animal à la maison ?",
        "r": "Un chat.",
        "type": "inutile"
      }
    ],
    "choix": [
      {
        "texte": "Je passe la main au pharmacien",
        "niveau": "bon",
        "retour": "Parfait : une toux sèche qui dure depuis plus de 3 semaines, chez une patiente sous ramipril. C'est peut-être un effet indésirable de son traitement."
      },
      {
        "texte": "Clarix Oxomémazine",
        "niveau": "mauvais",
        "retour": "Non : la toux dure depuis trop longtemps et elle peut venir du ramipril. Le pharmacien doit évaluer."
      },
      {
        "texte": "Phytoxil Toux",
        "niveau": "mauvais",
        "retour": "Non : une toux de plus de 3 semaines doit être évaluée, surtout sous traitement de la tension."
      },
      {
        "texte": "Je lui conseille d'arrêter le ramipril",
        "niveau": "mauvais",
        "retour": "Jamais : un patient ne doit pas arrêter son traitement de lui-même. C'est au pharmacien et au médecin de décider."
      }
    ]
  },
  {
    "id": "rhume-actifed",
    "titre": "Le rhume et l'Actifed",
    "fiche": "rhume",
    "patient": "Un homme de 28 ans",
    "dit": "Bonjour, je voudrais de l'Actifed Rhume, j'ai le nez complètement bouché.",
    "questions": [
      {
        "q": "Depuis quand avez-vous le nez bouché ?",
        "r": "Depuis 2 jours.",
        "type": "essentielle"
      },
      {
        "q": "Avez-vous de la fièvre ou mal au visage ?",
        "r": "Non, juste le nez bouché.",
        "type": "essentielle"
      },
      {
        "q": "Avez-vous une ordonnance ?",
        "r": "Non, pourquoi ?",
        "type": "essentielle"
      },
      {
        "q": "Avez-vous de l'hypertension ou un problème de cœur ?",
        "r": "Non.",
        "type": "utile"
      },
      {
        "q": "Prenez-vous d'autres médicaments ?",
        "r": "Non.",
        "type": "utile"
      },
      {
        "q": "Vous êtes venu en voiture ?",
        "r": "Non, à pied.",
        "type": "inutile"
      }
    ],
    "choix": [
      {
        "texte": "Stérimar Nez bouché et lavage du nez, en expliquant que l'Actifed est sur ordonnance",
        "niveau": "bon",
        "retour": "C'est la bonne réponse : depuis décembre 2024, la pseudoéphédrine est uniquement sur ordonnance. L'eau de mer hypertonique aide à déboucher le nez."
      },
      {
        "texte": "Je lui donne l'Actifed Rhume",
        "niveau": "mauvais",
        "retour": "Non : depuis le 11 décembre 2024, les médicaments à base de pseudoéphédrine ne se délivrent que sur ordonnance."
      },
      {
        "texte": "Un spray vasoconstricteur",
        "niveau": "mauvais",
        "retour": "Non : les sprays vasoconstricteurs sont aussi uniquement sur ordonnance."
      },
      {
        "texte": "Je passe la main au pharmacien",
        "niveau": "moyen",
        "retour": "Possible s'il insiste ou pose des questions, mais un conseil était possible ici : lavage hypertonique."
      }
    ]
  },
  {
    "id": "grossesse-ibuprofene",
    "titre": "Le mal de dos de la femme enceinte",
    "fiche": "douleur-fievre",
    "patient": "Une jeune femme",
    "dit": "J'ai très mal au dos, il me faudrait de l'ibuprofène s'il vous plaît.",
    "questions": [
      {
        "q": "C'est pour vous ?",
        "r": "Oui.",
        "type": "essentielle"
      },
      {
        "q": "Êtes-vous enceinte ou allaitez-vous ?",
        "r": "Oui, je suis enceinte de 7 mois.",
        "type": "essentielle"
      },
      {
        "q": "Prenez-vous des médicaments ?",
        "r": "Juste des vitamines pour la grossesse.",
        "type": "essentielle"
      },
      {
        "q": "La douleur est-elle inhabituelle ? Avez-vous de la fièvre ?",
        "r": "Non, c'est le dos, comme d'habitude mais plus fort.",
        "type": "essentielle"
      },
      {
        "q": "Avez-vous déjà pris de l'ibuprofène cette semaine ?",
        "r": "Non, pas encore.",
        "type": "utile"
      },
      {
        "q": "C'est une fille ou un garçon ?",
        "r": "Une fille !",
        "type": "inutile"
      }
    ],
    "choix": [
      {
        "texte": "Pas d'ibuprofène : je passe la main au pharmacien",
        "niveau": "bon",
        "retour": "Parfait : les AINS sont contre-indiqués à partir du 6e mois de grossesse, même en une seule prise. Le pharmacien conseillera, en général du paracétamol."
      },
      {
        "texte": "Je lui donne l'ibuprofène",
        "niveau": "mauvais",
        "retour": "Grave erreur : l'ibuprofène est contre-indiqué à partir du 6e mois de grossesse, à cause du risque pour le bébé."
      },
      {
        "texte": "Je lui donne du paracétamol directement",
        "niveau": "moyen",
        "retour": "Le paracétamol est bien le bon médicament, mais une femme enceinte doit toujours être vue par le pharmacien."
      },
      {
        "texte": "Je lui donne de l'aspirine",
        "niveau": "mauvais",
        "retour": "Non : l'aspirine est aussi un AINS, également contre-indiqué en fin de grossesse."
      }
    ]
  }
];
