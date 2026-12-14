const infraccions = [
  {
    "title": "Drogues",
    "literal": "Conduir una bicicleta/vehicle de mobilitat personal amb presència de drogues a l’organisme",
    "code": "14.1",
    "law": "TRLSV",
    "article": "14.1",
    "kind": "MG",
    "amount": 1000,
    "reduced": 500,
    "page": 5,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Alcoholèmia en menors",
    "literal": "Conduir un vehicle amb una taxa d'alcohol a la sang superior a 0 grams per litre, o d'alcohol en aire espirat superior a 0 mil·ligrams per litre",
    "code": "14.1",
    "law": "TRLSV",
    "article": "14.1",
    "kind": "MG",
    "amount": null,
    "reduced": null,
    "page": 5,
    "note": "Consulteu el barem de menors del catàleg (pàg. 37). En VMP, sense pèrdua de punts.",
    "groups": [
      1,
      2,
      3,
      4
    ]
  },
  {
    "title": "Negativa a la prova de drogues",
    "literal": "Incomplir l'obligació de tot conductor de bicicletes/vehicle de mobilitat personal de sotmetre's a les proves per a la detecció de la presència de drogues a l'organisme",
    "code": "14.2",
    "law": "TRLSV",
    "article": "14.2",
    "kind": "MG",
    "amount": 1000,
    "reduced": 500,
    "page": 5,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Conducció negligent",
    "literal": "Conduir una bicicleta/vehicle de mobilitat personal de forma negligent",
    "code": "3.1",
    "law": "RGC",
    "article": "3.1",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 7,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Conducció temerària",
    "literal": "Conduir una bicicleta/vehicle de mobilitat personal de forma temerària",
    "code": "3.1",
    "law": "RGC",
    "article": "3.1",
    "kind": "MG",
    "amount": 500,
    "reduced": 250,
    "page": 7,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Excés d’ocupants",
    "literal": "Transportar, en el vehicle ressenyat, un nombre de persones superior al de places autoritzades (indicar número de persones transportades i de places autoritzades)",
    "code": "9.1",
    "law": "RGC",
    "article": "9.1",
    "kind": "L",
    "amount": 80,
    "reduced": 40,
    "page": 8,
    "note": "Entrada general per excés de places. En un VMP, documenteu les places i el nombre d’ocupants. Reviseu l’ordenança aplicable i el criteri de tipificació abans de seleccionar el fet.",
    "keywords": "dues persones doble passatger acompanyant",
    "groups": [
      1,
      2,
      3,
      4
    ]
  },
  {
    "title": "Auriculars",
    "literal": "Conduir una bicicleta/ vehicle de mobilitat personal utilitzant cascos o auriculars connectats a aparells receptors o reproductors de so que disminueixen l’atenció permanent a la conducció.",
    "code": "18.2",
    "law": "RGC",
    "article": "18.2",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 10,
    "keywords": "auriculars cascos música orelleres",
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Telèfon mòbil",
    "literal": "Conduir una bicicleta/vehicle de mobilitat personal utilitzant dispositius de telefonia mòbil, navegadors o qualsevol altre sistema de comunicació que requereix intervenció manual del conductor",
    "code": "18.2",
    "law": "RGC",
    "article": "18.2",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 10,
    "keywords": "mòbil mobil telèfon whatsapp pantalla gps navegador",
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Alcoholèmia",
    "literal": "Conduir un vehicle amb una taxa d'alcohol a la sang superior a 0,5 grams per litre, o d'alcohol en aire espirat superior a 0,25 mil·ligrams per litre",
    "code": "20",
    "law": "RGC",
    "article": "20",
    "kind": "MG",
    "amount": null,
    "reduced": null,
    "page": 10,
    "note": "Consulteu el barem general del catàleg (pàg. 36). En VMP, sense pèrdua de punts.",
    "groups": [
      1,
      2,
      3,
      4
    ]
  },
  {
    "title": "Negativa a la prova d’alcoholèmia",
    "literal": "No sotmetre’s, a les proves de detecció alcohòlica. - - - -",
    "code": "21",
    "law": "RGC",
    "article": "21",
    "kind": "MG",
    "amount": 1000,
    "reduced": 500,
    "page": 11,
    "note": "La fitxa del catàleg recull diversos supòsits. Per a VMP, sense pèrdua de punts.",
    "groups": [
      1,
      2,
      3,
      4
    ]
  },
  {
    "title": "Via prohibida",
    "literal": "Circular amb un vehicle de mobilitat personal per un lloc prohibit",
    "code": "38.4",
    "law": "RGC",
    "article": "38.4",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 14,
    "note": "Comproveu la classe de via i la senyalització. L’art. 38.4 preveu excepcions en vies interurbanes i túnels urbans quan es tracti d’una via ciclista o d’una via amb circulació de vehicles de motor prohibida, sempre que la senyalització ho permeti.",
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Casc de protecció",
    "literal": "No utilitzar, o utilitzar inadequadament cordat, el conductor d’un VMP, el casc de protecció homologat o certificat",
    "code": "118.3",
    "law": "RGC",
    "article": "118.3",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 28,
    "note": "Obligació reglamentària des de l’1/10/2026 (RD 518/2026).",
    "keywords": "casc casc homologat casc certificat",
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Element lluminós o retroreflectant",
    "literal": "No utilitzar els conductors d’un vehicle de mobilitat personal que circulin entre el vespre i la sortida del sol, o en condicions meteorològiques o ambientals que disminueixin sensiblement la visibilitat, un element lluminós o retroreflectant visible a una distància mínima de 150 metres",
    "code": "118.3",
    "law": "RGC",
    "article": "118.3",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 28,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Armilla reflectant en ús professional",
    "literal": "No utilitzar, el conductor del vehicle ressenyat, que desenvolupa la seva activitat professional, una armilla reflectant d’alta visibilitat, en tot tipus de vies",
    "code": "118.4",
    "law": "RGC",
    "article": "118.4",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 28,
    "note": "Aplicable al conductor que desenvolupa la seva activitat professional amb el VMP.",
    "groups": [
      1,
      2,
      3,
      4
    ]
  },
  {
    "title": "Ordres dels agents",
    "literal": "No obeir per part dels conductors de bicicletes i de vehicles de mobilitat personal, les ordres dels agents de l’autoritat en servei de regulació del trànsit",
    "code": "141.1",
    "law": "RGC",
    "article": "141.1",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 31,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Semàfor vermell",
    "literal": "No respectar, el conductor d’una bicicleta/vehicle de mobilitat personal, el llum vermell d’un semàfor",
    "code": "143.1-D",
    "law": "RGC",
    "article": "143.1-D",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 32,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "STOP vertical",
    "literal": "No detenir-se una bicicleta/vehicle de mobilitat personal, en un senyal de detenció obligatòria ( STOP)",
    "code": "145.2-A",
    "law": "RGC",
    "article": "145.2-A",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 32,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Cediu el pas vertical",
    "literal": "No obeir una bicicleta/vehicle de mobilitat personal, un senyal de cediu el pas",
    "code": "145.2-A",
    "law": "RGC",
    "article": "145.2-A",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 32,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Cediu el pas horitzontal",
    "literal": "No respectar una bicicleta/un vehicle de mobilitat personal ( VMP), un senyal horitzontal de cediu el pas",
    "code": "147.2-E",
    "law": "RGC",
    "article": "147.2-E",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 33,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "STOP horitzontal",
    "literal": "No detenir-se una bicicleta/un vehicle de mobilitat personal ( VMP), en el senyal horitzontal de detenció obligatòria",
    "code": "147.2-E",
    "law": "RGC",
    "article": "147.2-E",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 33,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Vorera",
    "literal": "Circular, amb el vehicle ressenyat, per la vorera",
    "code": "152.1",
    "law": "RGC",
    "article": "152.1",
    "kind": "L",
    "amount": 100,
    "reduced": 50,
    "page": 34,
    "note": "A la resta de zones de vianants, comproveu l’autorització per ordenança i la prioritat dels vianants.",
    "keywords": "vorera voreres zona de vianants",
    "groups": [
      1,
      2,
      3,
      4
    ]
  },
  {
    "title": "Circulació pel carril dret",
    "literal": "No circular, un VMP, pel carril dret en una via que disposa d’almenys dos carrils de circulació per sentit",
    "code": "155.2",
    "law": "RGC",
    "article": "155.2",
    "kind": "L",
    "amount": 80,
    "reduced": 40,
    "page": 34,
    "note": "Es poden utilitzar altres carrils per canviar de direcció o per raons de seguretat (arts. 155.2 i 153.3 RGC).",
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Edat mínima",
    "literal": "Conduir un vehicle de mobilitat personal un menor de 15 anys",
    "code": "155.3",
    "law": "RGC",
    "article": "155.3",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 34,
    "keywords": "menor 15 anys",
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Senyalització de maniobres amb el braç",
    "literal": "No utilitzar, el conductor d’un vehicle de mobilitat personal, el braç per advertir la resta dels usuaris de la via sobre la maniobra que hagi d’efectuar",
    "code": "155.4",
    "law": "RGC",
    "article": "155.4",
    "kind": "L",
    "amount": 80,
    "reduced": 40,
    "page": 34,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Enllumenat del vehicle",
    "literal": "No portar, el vehicle de mobilitat personal, l’enllumenat encès durant la nit",
    "code": "155.5",
    "law": "RGC",
    "article": "155.5",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 34,
    "note": "El fet literal del catàleg es refereix a la nit. L’enllumenat diürn permanent de l’art. 155.5 RGC és exigible a partir de l’1/10/2027 (disposició transitòria tercera del RD 518/2026).",
    "keywords": "llums llum il·luminació",
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Autorització de circulació · vehicle no matriculable",
    "literal": "Circular amb un vehicle que no té la corresponent autorització administrativa (indicar de quina autorització es tracta)",
    "code": "1.1",
    "law": "RGV",
    "article": "1.1",
    "kind": "MG",
    "amount": 500,
    "reduced": 250,
    "page": 39,
    "groups": [
      3
    ]
  },
  {
    "title": "Autorització de circulació · vehicle matriculable",
    "literal": "Circular amb el vehicle ressenyat sense haver obtingut, prèviament, l’autorització administrativa corresponent",
    "code": "1.2",
    "law": "RGV",
    "article": "1.2",
    "kind": "MG",
    "amount": 500,
    "reduced": 250,
    "page": 39,
    "groups": [
      4
    ]
  },
  {
    "title": "Certificat de circulació",
    "literal": "Circular amb un vehicle de mobilitat personal ( VMP) que no disposa del certificat de circulació",
    "code": "22 -",
    "law": "RGV",
    "article": "22 bis.2.a",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 41,
    "note": "VMP comercialitzats a partir del 22/01/2024. Els anteriors poden circular sense certificat fins al 22/01/2027 inclòs. Si el VMP s’ha comercialitzat a partir del 22/01/2024 i també manca la inscripció, el SCT indica denunciar només el certificat.",
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Etiqueta identificativa o placa del fabricant",
    "literal": "No disposar i exhibir en un vehicle de mobilitat personal l’etiqueta identificativa o la placa de marcatge del fabricant",
    "code": "22.B.2",
    "law": "RGV",
    "article": "22 bis.2.c",
    "kind": "L",
    "amount": 80,
    "reduced": 40,
    "page": 41,
    "note": "Concreteu si manca l’etiqueta o la placa. El SCT indica prioritzar el certificat davant la manca de placa i la inscripció davant la manca d’etiqueta quan els supòsits coincideixen.",
    "keywords": "matrícula placa etiqueta M",
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Inscripció registral",
    "literal": "No inscriure un vehicle de mobilitat personal al Registre Nacional de Vehicles",
    "code": "22.B.2",
    "law": "RGV",
    "article": "22 bis.2.b",
    "kind": "L",
    "amount": 100,
    "reduced": 50,
    "page": 41,
    "note": "Si també manca l’etiqueta, el SCT indica denunciar només la manca d’inscripció.",
    "keywords": "registre RNV inscripció registral",
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Requisits tècnics · molt greu",
    "literal": "No complir el vehicle de mobilitat personal els requisits tècnics regulats a l’Annex XXI i que afecten greument la seguretat viària (cal indicar quin és l’incompliment; ex: modificació estructural)",
    "code": "22.B.2",
    "law": "RGV",
    "article": "22 bis.2.a i annex XXI",
    "kind": "MG",
    "amount": 500,
    "reduced": 250,
    "page": 41,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Requisits tècnics · greu",
    "literal": "No complir el vehicle de mobilitat personal els requisits tècnics regulats a l’Annex XXI viària (cal indicar quin és l’incompliment; ex: no funciona el sistema d'il·luminació)",
    "code": "22.B.2",
    "law": "RGV",
    "article": "22 bis.2.a i annex XXI",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 41,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Requisits tècnics · lleu",
    "literal": "No complir el vehicle de mobilitat personal els requisits tècnics regulats a l’Annex XXI (cal indicar quin és l’incompliment; ex: cavallet)",
    "code": "22.B.2",
    "law": "RGV",
    "article": "22 bis.2.a i annex XXI",
    "kind": "L",
    "amount": 80,
    "reduced": 40,
    "page": 41,
    "groups": [
      1,
      2
    ]
  },
  {
    "title": "Assegurança del vehicle personal lleuger (VPL)",
    "literal": "Circular el vehicle personal lleuger sense que consti que el propietari tingui subscrit i mantingui en vigor un contracte d’assegurança que cobreixi la responsabilitat civil derivada de la seva circulació",
    "code": "2.1",
    "law": "Assegurança",
    "article": "DA 1a de la Llei 5/2025",
    "kind": null,
    "amount": 300,
    "reduced": 150,
    "page": 43,
    "note": "Segons el Comunicat SCT 7/2026, cal que disposi de certificat, inscripció i etiqueta.",
    "keywords": "segur seguro pòlissa",
    "groups": [
      1
    ]
  },
  {
    "title": "Assegurança del vehicle considerat de motor",
    "literal": "Circular el vehicle ressenyat sense que consti que el propietari tingui subscrit i mantingui en vigor un contracte d’assegurança que cobreixi la responsabilitat civil derivada de la seva circulació",
    "code": "2.1",
    "law": "Assegurança",
    "article": "Art. 2.1 del RDL 8/2004",
    "kind": null,
    "amount": 800,
    "reduced": 400,
    "page": 43,
    "note": "Segons el Comunicat SCT 7/2026, per a un VMP considerat vehicle de motor, independentment del certificat o de la inscripció. També per a un vehicle no matriculable del grup 3 quan tingui la consideració de vehicle de motor.",
    "keywords": "segur seguro pòlissa",
    "groups": [
      2,
      3
    ]
  },
  {
    "title": "Sentit contrari · doble sentit",
    "literal": "Circular per l'esquerra, en sentit contrari a l’estipulat, en una via de doble sentit de la circulació",
    "code": "29.2",
    "law": "RGC",
    "article": "29.2",
    "kind": "MG",
    "amount": 500,
    "reduced": 250,
    "page": 11,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Circulació prohibida",
    "literal": "No obeir un senyal de circulació prohibida per a tota classe de vehicles",
    "code": "145.2-B",
    "law": "RGC",
    "article": "145.2-B",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 32,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Entrada prohibida · R-101",
    "literal": "No obeir un senyal d’entrada prohibida per a tota classe de vehicles",
    "code": "145.2-B",
    "law": "RGC",
    "article": "145.2-B",
    "kind": "L",
    "amount": 80,
    "reduced": 40,
    "page": 32,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Entrada prohibida a determinats vehicles",
    "literal": "No obeir un senyal d’entrada prohibida per a determinats vehicles",
    "code": "145.2-B",
    "law": "RGC",
    "article": "145.2-B",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 32,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Gir a la dreta prohibit",
    "literal": "No obeir un senyal de gir a la dreta prohibit",
    "code": "145.2-D",
    "law": "RGC",
    "article": "145.2-D",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 32,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Gir a l’esquerra prohibit",
    "literal": "No obeir un senyal de gir a l’esquerra prohibit",
    "code": "145.2-D",
    "law": "RGC",
    "article": "145.2-D",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 32,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Mitja volta prohibida",
    "literal": "No obeir un senyal de mitja volta prohibida",
    "code": "145.2-D",
    "law": "RGC",
    "article": "145.2-D",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 32,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Avançament prohibit",
    "literal": "No obeir un senyal d’avançament prohibit",
    "code": "145.2-D",
    "law": "RGC",
    "article": "145.2-D",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 32,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Curses no autoritzades",
    "literal": "Participar en competicions i curses de vehicles no autoritzades.",
    "code": "55.2",
    "law": "RGC",
    "article": "55.2",
    "kind": "MG",
    "amount": 500,
    "reduced": 250,
    "page": 15,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Canvi de sentit amb perill",
    "literal": "Efectuar el canvi de sentit de la marxa amb perill per als altres usuaris de la via (indicar el perill creat)",
    "code": "78.1",
    "law": "RGC",
    "article": "78.1",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 20,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Accident · identitat",
    "literal": "No facilitar la identitat a altres persones implicades en un accident de circulació",
    "code": "129.2.f)",
    "law": "RGC",
    "article": "129.2.f)",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 30,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Accident · dades del vehicle",
    "literal": "No facilitar les dades del vehicle a altres persones implicades en un accident de circulació",
    "code": "129.2.g)",
    "law": "RGC",
    "article": "129.2.g)",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 30,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Accident · fugida",
    "literal": "Fugir del lloc de l’accident, estant-hi implicat, sense facilitar les dades a la resta de persones implicades o als agents de l’autoritat (129.2.b RGC)",
    "code": "129.2 b)",
    "law": "RGC",
    "article": "129.2 b)",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 30,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Prioritat en intersecció senyalitzada",
    "literal": "No cedir el pas en una intersecció senyalitzada de manera que s’obliga a un altre vehicle a maniobrar bruscament",
    "code": "56.1",
    "law": "RGC",
    "article": "56.1",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 15,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Prioritat de la dreta",
    "literal": "No cedir el pas a un vehicle que s’acosta per la dreta en una intersecció sense senyalitzar, de manera que se’l força a maniobrar bruscament",
    "code": "57.1",
    "law": "RGC",
    "article": "57.1",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 15,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable si concorren els elements del fet denunciat i la senyalització afecta el vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Precaució amb altres usuaris",
    "literal": "Conduir sense la precaució necessària davant la proximitat d'altres usuaris de la via",
    "code": "17.1",
    "law": "RGC",
    "article": "17.1",
    "kind": "L",
    "amount": 80,
    "reduced": 40,
    "page": 10,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Càrrega inestable",
    "literal": "Circular amb un vehicle amb una càrrega que pot comprometre l’estabilitat del vehicle a causa del seu condicionament",
    "code": "14.1.b)",
    "law": "RGC",
    "article": "14.1.b)",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 9,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Sentit contrari ordenat per l’autoritat",
    "literal": "Circular per una via en sentit contrari a l'ordenat per l'Autoritat competent per raons de fluïdesa o seguretat del trànsit",
    "code": "37.1",
    "law": "RGC",
    "article": "37.1",
    "kind": "MG",
    "amount": 500,
    "reduced": 250,
    "page": 13,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Prioritat dels vianants",
    "literal": "No respectar la prioritat de pas dels vianants, en un pas degudament senyalitzat, en una vorera i en les demés zones de vianants.",
    "code": "65.1.a)",
    "law": "RGC",
    "article": "65.1.a)",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 17,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Prioritat dels ciclistes",
    "literal": "No respectar la prioritat de pas dels ciclistes que circulen per un carril bici, pas per a ciclistes o voral degudament senyalitzats",
    "code": "64.a)",
    "law": "RGC",
    "article": "64.a)",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 17,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Prioritat en glorieta",
    "literal": "Accedir a una glorieta sense cedir el pas a un vehicle que circula per la via circular, de manera que se'l força a maniobrar bruscament",
    "code": "57.1.c)",
    "law": "RGC",
    "article": "57.1.c)",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 16,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Obres · indicacions",
    "literal": "No obeir les indicacions del personal destinat a la regulació del pas de vehicles en trams en obres",
    "code": "60.5",
    "law": "RGC",
    "article": "60.5",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 16,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Accident · perill",
    "literal": "Detenir el vehicle de manera que crea un nou perill per a la circulació, en trobar-se implicat en un accident de circulació (indicar perill creat)",
    "code": "129.2.a)",
    "law": "RGC",
    "article": "129.2.a)",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 30,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Accident · col·laboració",
    "literal": "No facilitar la identitat als agents de l’autoritat o no col·laborar amb els agents de l’autoritat, en trobar-se implicat en un accident de circulació",
    "code": "129.2.b)",
    "law": "RGC",
    "article": "129.2.b)",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 30,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Accident · seguretat",
    "literal": "No esforçar-se a restablir o mantenir la seguretat de la circulació, en trobar-se implicat en un accident de circulació",
    "code": "129.2.c)",
    "law": "RGC",
    "article": "129.2.c)",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 30,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Accident · proves",
    "literal": "Modificar l’estat de les coses i de les empremtes o altres proves que poden resultar útils per determinar responsabilitats, en trobar-se implicat en un accident de circulació",
    "code": "129.2.c)",
    "law": "RGC",
    "article": "129.2.c)",
    "kind": "L",
    "amount": 80,
    "reduced": 40,
    "page": 30,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Accident · auxili",
    "literal": "No prestar a les víctimes l’auxili que resulti més adequat o no demanar auxili sanitari per a les víctimes, en trobar-se implicat en un accident de circulació",
    "code": "129.2.d)",
    "law": "RGC",
    "article": "129.2.d)",
    "kind": "L",
    "amount": 80,
    "reduced": 40,
    "page": 30,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Parada i estacionament prohibits",
    "literal": "No obeir un senyal de parada i estacionament prohibit",
    "code": "145.2-D",
    "law": "RGC",
    "article": "145.2-D",
    "kind": "L",
    "amount": 80,
    "reduced": 40,
    "page": 32,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Estacionament prohibit",
    "literal": "No obeir un senyal d’estacionament prohibit",
    "code": "145.2-D",
    "law": "RGC",
    "article": "145.2-D",
    "kind": "L",
    "amount": 80,
    "reduced": 40,
    "page": 32,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  },
  {
    "title": "Separació mínima senyalitzada",
    "literal": "No obeir un senyal de separació mínima",
    "code": "145.2-D",
    "law": "RGC",
    "article": "145.2-D",
    "kind": "G",
    "amount": 200,
    "reduced": 100,
    "page": 32,
    "groups": [
      1,
      2,
      3,
      4
    ],
    "note": "Aplicable segons el fet i la categoria del vehicle. En VMP, sense detracció de punts."
  }
];
