/*
 * Rayons virtuels : zones cliquables sur les photos du rayon.
 * "box" : [gauche, haut, droite, bas] en pixels sur la photo d'origine (w × h).
 */
window.GUIDE = window.GUIDE || {};
GUIDE.rayons = [
  {
    "id": "gorge",
    "titre": "Le rayon gorge",
    "image": "assets/rayons/gorge.jpg",
    "w": 2016,
    "h": 1512,
    "intro": "Le rayon des maux de gorge, avec quelques produits contre la douleur à droite.",
    "zones": [
      {
        "nom": "Lysopaïne Maux de gorge aigus",
        "box": [
          0,
          330,
          500,
          1020
        ],
        "info": "Anesthésique (ambroxol 20 mg), sans sucre. Douleur quand on avale. Dès 12 ans.",
        "famille": "Gorge : douleur en avalant",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "Colludol",
        "box": [
          465,
          490,
          940,
          1010
        ],
        "info": "Spray : lidocaïne + hexamidine. Douleur quand on avale. Dès 6 ans. Adulte : 1 à 2 pulvérisations 3 fois par jour, 5 jours maximum.",
        "famille": "Gorge : douleur en avalant",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "Hexaspray",
        "box": [
          945,
          490,
          1425,
          1000
        ],
        "info": "Collutoire antiseptique (biclotymol). Mal de gorge qui commence. Dès 30 mois.",
        "famille": "Gorge : gêne modérée",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "StrepsilSpray Lidocaïne",
        "box": [
          1410,
          560,
          1580,
          940
        ],
        "info": "Spray antiseptique + anesthésique. Douleur quand on avale. Dès 12 ans.",
        "famille": "Gorge : douleur en avalant",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "Ibuprofène Biogaran conseil 400 mg",
        "box": [
          1580,
          790,
          1940,
          980
        ],
        "info": "AINS : douleur, fièvre, inflammation. Adultes et enfants de plus de 30 kg. Pas pendant la grossesse, pas avec un anticoagulant.",
        "famille": "Douleur et fièvre",
        "fiche": "douleur-fievre"
      },
      {
        "nom": "Dafalgan",
        "box": [
          1640,
          0,
          2016,
          350
        ],
        "info": "Paracétamol : douleur et fièvre. 1 g par prise, 4 h entre deux prises, 3 g par jour maximum sans avis médical.",
        "famille": "Douleur et fièvre",
        "fiche": "douleur-fievre"
      },
      {
        "nom": "Vocadys",
        "box": [
          1300,
          0,
          1580,
          200
        ],
        "info": "Pâtes à sucer : lidocaïne + énoxolone + érysimum. Douleur quand on avale. Dès 6 ans.",
        "famille": "Gorge : douleur en avalant",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "HerbalGem Gommes chantres",
        "box": [
          920,
          0,
          1290,
          200
        ],
        "info": "Gommes aux bourgeons, miel citron : voix enrouée.",
        "famille": "Gorge : voix enrouée",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "HerbalGem Sirop chantres",
        "box": [
          600,
          0,
          860,
          200
        ],
        "info": "Sirop pour la voix enrouée.",
        "famille": "Gorge : voix enrouée",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "Strepsils Lidocaïne",
        "box": [
          175,
          1160,
          610,
          1500
        ],
        "info": "Pastilles antiseptique + anesthésique. Douleur quand on avale. Dès 12 ans.",
        "famille": "Gorge : douleur en avalant",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "Strepsils Citron sans sucre",
        "box": [
          620,
          1180,
          1000,
          1470
        ],
        "info": "Pastilles antiseptiques. Mal de gorge qui commence. Dès 6 ans. Sans sucre.",
        "famille": "Gorge : gêne modérée",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "Nurofen",
        "box": [
          1800,
          1150,
          2016,
          1350
        ],
        "info": "Ibuprofène (AINS) : mêmes précautions que l'ibuprofène Biogaran.",
        "famille": "Douleur et fièvre",
        "fiche": "douleur-fievre"
      }
    ]
  },
  {
    "id": "nez",
    "titre": "Le rayon nez et rhume",
    "image": "assets/rayons/nez.jpg",
    "w": 2016,
    "h": 1512,
    "intro": "Lavage du nez en haut, compléments contre les coups de froid en bas.",
    "zones": [
      {
        "nom": "ProRhinel Nez bouché, nez qui coule",
        "box": [
          185,
          330,
          265,
          900
        ],
        "info": "Lavage nasal en cas de rhume.",
        "famille": "Nez : lavage",
        "fiche": "rhume"
      },
      {
        "nom": "ProRhinel Spray nourrissons et jeunes enfants",
        "box": [
          265,
          240,
          455,
          900
        ],
        "info": "Lavage nasal doux pour les nourrissons et jeunes enfants. Un nourrisson enrhumé doit être vu par le pharmacien.",
        "famille": "Nez : lavage",
        "fiche": "rhume"
      },
      {
        "nom": "Pharmactiv Spray nasal fort",
        "box": [
          455,
          460,
          625,
          895
        ],
        "info": "Huiles essentielles (ravintsara, eucalyptus, géranium) et propolis. Adulte. Pas en cas d'allergie aux produits de la ruche.",
        "famille": "Nez : produit naturel",
        "fiche": "rhume"
      },
      {
        "nom": "Pharmactiv Le spray nasal isotonique",
        "box": [
          620,
          220,
          825,
          885
        ],
        "info": "Eau de mer isotonique : hygiène du nez tous les jours. Adultes, enfants et nourrissons.",
        "famille": "Nez qui coule",
        "fiche": "rhume"
      },
      {
        "nom": "Stérimar Nez bouché",
        "box": [
          805,
          190,
          1225,
          880
        ],
        "info": "Eau de mer hypertonique : aide à déboucher le nez, sans médicament.",
        "famille": "Nez bouché",
        "fiche": "rhume"
      },
      {
        "nom": "Stérimar Nez sujet aux rhumes",
        "box": [
          1220,
          170,
          1430,
          860
        ],
        "info": "Eau de mer physiologique au cuivre : prévention des rhumes.",
        "famille": "Nez qui coule",
        "fiche": "rhume"
      },
      {
        "nom": "Stérimar Hygiène du nez",
        "box": [
          1430,
          130,
          1900,
          840
        ],
        "info": "Eau de mer physiologique : hygiène quotidienne du nez.",
        "famille": "Nez qui coule",
        "fiche": "rhume"
      },
      {
        "nom": "ProRhinel Extra eucalyptus",
        "box": [
          1895,
          360,
          2016,
          840
        ],
        "info": "Spray nez congestionné, avec eucalyptus.",
        "famille": "Nez bouché",
        "fiche": "rhume"
      },
      {
        "nom": "Pranarôm Aromaforce Coups de froid",
        "box": [
          70,
          1210,
          360,
          1512
        ],
        "info": "Complément aux huiles essentielles. Adulte.",
        "famille": "Coups de froid",
        "fiche": "rhume"
      },
      {
        "nom": "Activox Flash'Rub",
        "box": [
          360,
          1130,
          720,
          1512
        ],
        "info": "Complément aux plantes, premiers signes. Adulte.",
        "famille": "Coups de froid",
        "fiche": "rhume"
      },
      {
        "nom": "Efirub Coups de froid",
        "box": [
          1325,
          1030,
          1760,
          1512
        ],
        "info": "Complément : bouillon blanc, échinacée, vitamine C.",
        "famille": "Coups de froid",
        "fiche": "rhume"
      },
      {
        "nom": "Efirub Sinuxin",
        "box": [
          1770,
          1030,
          2016,
          1512
        ],
        "info": "Complément sinus et cavités nasales.",
        "famille": "Coups de froid",
        "fiche": "rhume"
      }
    ]
  },
  {
    "id": "toux",
    "titre": "Le rayon toux",
    "image": "assets/rayons/toux.jpg",
    "w": 2016,
    "h": 1512,
    "intro": "Toux grasse en haut, produits à la propolis en bas.",
    "zones": [
      {
        "nom": "Clarix Carbocistéine 750 mg/10 ml",
        "box": [
          210,
          250,
          610,
          890
        ],
        "info": "Mucolytique, toux grasse. Unidoses buvables, sans sucre. Dès 15 ans. Jamais avec un antitussif.",
        "famille": "Toux grasse",
        "fiche": "toux"
      },
      {
        "nom": "Clarix Carbocistéine 5 %",
        "box": [
          605,
          215,
          925,
          860
        ],
        "info": "Mucolytique, toux grasse. Solution buvable adultes. Dès 15 ans.",
        "famille": "Toux grasse",
        "fiche": "toux"
      },
      {
        "nom": "Ambroxol Biogaran conseil 30 mg",
        "box": [
          915,
          330,
          1080,
          865
        ],
        "info": "Mucolytique, toux grasse. Comprimés, adultes.",
        "famille": "Toux grasse",
        "fiche": "toux"
      },
      {
        "nom": "HerbalGem Sirop Respiration",
        "box": [
          1300,
          320,
          1540,
          855
        ],
        "info": "Sirop bio aux bourgeons, sureau, marrube et miel : confort respiratoire.",
        "famille": "Toux : plantes",
        "fiche": "toux"
      },
      {
        "nom": "Fluimucil 600 mg",
        "box": [
          1540,
          410,
          1900,
          850
        ],
        "info": "Acétylcystéine, mucolytique : 1 sachet par jour, adultes.",
        "famille": "Toux grasse",
        "fiche": "toux"
      },
      {
        "nom": "3 Chênes Propolis spray",
        "box": [
          350,
          1050,
          555,
          1490
        ],
        "info": "Spray buccal propolis, thym, menthe : gorge qui gratte. Pas en cas d'allergie aux produits de la ruche.",
        "famille": "Gorge qui gratte",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "HerbalGem Sirop Propolis",
        "box": [
          545,
          1010,
          770,
          1490
        ],
        "info": "Sirop bio à la propolis : immunité, respiration.",
        "famille": "Propolis",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "3 Chênes Propolis sirop",
        "box": [
          765,
          1000,
          1010,
          1500
        ],
        "info": "Complément : propolis, acérola (vitamine C), romarin.",
        "famille": "Propolis",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "3 Chênes Propolis pastilles",
        "box": [
          1010,
          1010,
          1325,
          1480
        ],
        "info": "Pastilles à sucer propolis, vitamine C, thym.",
        "famille": "Propolis",
        "fiche": "mal-de-gorge"
      },
      {
        "nom": "Pharmactiv Pastilles pour la gorge",
        "box": [
          1330,
          1190,
          1900,
          1490
        ],
        "info": "Propolis, vitamine C, menthe poivrée ; goût miel-citron. Dès 12 ans.",
        "famille": "Gorge qui gratte",
        "fiche": "mal-de-gorge"
      }
    ]
  }
];
