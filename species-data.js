/*
 * Base técnica de especies utilizada por la revista HTML.
 * - Las fichas se ordenan automáticamente por nombre común.
 * - `taxonQuery` permite buscar fotografías y taxonomía activa en iNaturalist.
 * - Los tamaños son rangos referenciales para la maqueta y deben validarse.
 * - `origin: "introduced"` muestra la etiqueta NO NATIVA / INTRODUCIDA.
 */

window.GUIDE_CONFIG = {
  title: "Guía de campo",
  park: "Parque del Bicentenario",
  edition: "Maqueta A2 01",
  lastTaxonomyReview: "2026-12-22",
  categoryOrder: ["amphibians", "reptiles", "mammals", "birds", "flora"],
  categories: {
    amphibians: { label: "Anfibios", color: "#087d87", icon: "frog", habitat: "Laguna, bordes húmedos y sectores con vegetación baja." },
    reptiles: { label: "Reptiles", color: "#b57a00", icon: "lizard", habitat: "Pastizales, bordes soleados, suelo suelto y refugios." },
    mammals: { label: "Mamíferos", color: "#8b2855", icon: "mammal", habitat: "Áreas abiertas, pastizales y bordes tranquilos del parque." },
    birds: { label: "Aves", color: "#4c7a12", icon: "bird", habitat: "Laguna, arboledas, pastizales y áreas abiertas, según la especie." },
    flora: { label: "Flora arbórea", color: "#238a32", icon: "tree", habitat: "Sectores forestados y jardines; ubicación exacta por relevar." }
  }
};

const S = (category, common, scientific, min, max, options = {}) => ({
  category, common, scientific, taxonQuery: options.taxonQuery || scientific,
  size: { min, max, unit: options.unit || "cm", compare: options.compare || (category === "amphibians" ? "hand" : "person") },
  origin: options.origin || "native",
  habitat: options.habitat || "",
  description: options.description || "Ficha inicial. Descripción diagnóstica y registros del parque pendientes de revisión.",
  taxonNote: options.taxonNote || "",
  sourceUrl: options.sourceUrl || ""
});

window.SPECIES = [
  // ANFIBIOS
  S("amphibians", "Cururú", "Rhinella diptycha", 12, 20, { compare: "hand" }),
  S("amphibians", "Escuercito común", "Odontophrynus asper", 4, 6, { compare: "hand", taxonNote: "Identidad y presencia local a validar." }),
  S("amphibians", "Rana chaqueña", "Leptodactylus macrosternum", 5, 9, { taxonNote: "Publicada como Leptodactylus chaquensis." }),
  S("amphibians", "Rana de cuatro ojos rojiza", "Pleurodema borellii", 3, 5, { compare: "hand" }),
  S("amphibians", "Rana de bigotes", "Leptodactylus mystacinus", 4.4, 6.7),
  S("amphibians", "Rana excavadora", "Leptodactylus cf. gualambensis", 3.5, 5, { taxonNote: "Registro publicado como Leptodactylus fuscus. Identidad local a confirmar." }),
  S("amphibians", "Rana llorona", "Physalaemus biligonigerus", 3, 5, { compare: "hand" }),
  S("amphibians", "Rana maulladora", "Physalaemus albonotatus", 3, 4.5, { compare: "hand" }),
  S("amphibians", "Rana mono de vientre pintado", "Phyllomedusa sauvagii", 7, 10, { taxonNote: "Presencia en el parque a verificar." }),
  S("amphibians", "Rana piadora", "Leptodactylus latinasus", 3, 5, { compare: "hand" }),
  S("amphibians", "Rana trepadora andina", "Boana riojana", 5, 7.5),
  S("amphibians", "Ranita cuatro ojos de Juliaca", "Pleurodema cinereum", 3, 5, { compare: "hand", taxonNote: "Nombre común y presencia en el parque a validar." }),
  S("amphibians", "Ranita hocicuda común", "Scinax fuscovarius", 4, 6, { compare: "hand" }),
  S("amphibians", "Ranita hocicuda lisa", "Scinax nasicus", 2.5, 4),
  S("amphibians", "Ranita rayada", "Leptodactylus gracilis", 4, 5.5),
  S("amphibians", "Sapo argentino", "Rhinella arenarum", 9, 14, { compare: "hand" }),

  // REPTILES
  S("reptiles", "Coral chaqueña", "Micrurus pyrrhocryptus", 60, 120, {
    taxonNote: "Se corrigió la grafía pyrrhocryptus.", compare: "person"
  }),
  S("reptiles", "Culebra arenera", "Philodryas psammophidea", 80, 120, {
    sourceUrl: "https://www.argentinat.org/taxa/109288", compare: "person"
  }),
  S("reptiles", "Culebra ciega panza clara", "Epictia albipuncta", 15, 25, {
    sourceUrl: "https://www.argentinat.org/taxa/32541", compare: "hand"
  }),
  S("reptiles", "Culebra yungueña", "Erythrolamprus ceii", 60, 100, {
    sourceUrl: "https://www.argentinat.org/taxa/539034", compare: "person"
  }),
  S("reptiles", "Culebra trepadora yungueña", "Philodryas varia", null, 150),
  S("reptiles", "Escinco rayado", "Aspronema dorsivittatum", null, 11),
  S("reptiles", "Falsa yarará sapera", "Xenodon merremii", 80, 140, { compare: "person" }),
  S("reptiles", "Gecko de Borelli", "Homonota borellii", null, null),
  S("reptiles", "Lagartija parda chaqueña", "Cercosaura schreibersii", 10, 12),
  S("reptiles", "Ñanduriré común", "Dipsas turgida", null, 40),
  S("reptiles", "Tortuga de laguna", "Phrynops hilarii", 35, 45, {
    compare: "hand", sourceUrl: "https://www.inaturalist.org/observations/153580260"
  }),
  S("reptiles", "Viborita ciega", "Amphisbaena darwinii", 25, 45, {
    sourceUrl: "https://www.argentinat.org/taxa/539252", compare: "hand"
  }),
  S("reptiles", "Yarará chica", "Bothrops diporus", 60, 100, { compare: "person" }),

  // MAMÍFEROS
  S("mammals", "Liebre europea", "Lepus europaeus", 48, 70, {
    origin: "introduced", description: "Especie introducida. Ficha de identificación y distribución local en preparación."
  }),
  S("mammals", "Zorro gris", "Lycalopex grisea", 42, 68, {
    taxonQuery: "Lycalopex grisea", taxonNote: "Mammal Diversity Database acepta Lycalopex grisea; otras fuentes mantienen L. griseus."
  }),

  // AVES
  S("birds", "Bandurria boreal", "Theristicus caudatus", 70, 76),
  S("birds", "Benteveo", "Pitangus sulphuratus", 21, 25, { compare: "hand" }),
  S("birds", "Cachilo vallisto", "Rhynchospiza dabbenei", 14, 16, { compare: "hand" }),
  S("birds", "Carancho", "Caracara plancus", 49, 60),
  S("birds", "Carpintero real", "Colaptes melanochloros", 23, 28, { compare: "hand" }),
  S("birds", "Chajá", "Chauna torquata", 80, 95),
  S("birds", "Chimango", "Daptrius chimango", 37, 43, { taxonQuery: "Milvago chimango", taxonNote: "La combinación genérica varía entre listas; se mostrará el taxón activo recuperado." }),
  S("birds", "Chingolo", "Zonotrichia capensis", 13, 15, { compare: "hand" }),
  S("birds", "Cigüeña americana", "Ciconia maguari", 95, 105),
  S("birds", "Corbatita", "Sporophila caerulescens", 10, 11, { compare: "hand" }),
  S("birds", "Coscoroba", "Coscoroba coscoroba", 90, 115),
  S("birds", "Cuervillo de cañada", "Plegadis chihi", 56, 64),
  S("birds", "Gallareta chica", "Fulica leucoptera", 35, 43),
  S("birds", "Gallareta ligas rojas", "Fulica armillata", 45, 55),
  S("birds", "Garza azul", "Egretta caerulea", 56, 64),
  S("birds", "Garza blanca", "Ardea alba", 85, 100),
  S("birds", "Garcita blanca", "Egretta thula", 56, 66),
  S("birds", "Halconcito colorado", "Falco sparverius", 22, 31),
  S("birds", "Hornero", "Furnarius rufus", 18, 20, { compare: "hand" }),
  S("birds", "Jacana", "Jacana jacana", 21, 25, { compare: "hand" }),
  S("birds", "Jilguero dorado", "Sicalis flaveola", 13, 14, { compare: "hand" }),
  S("birds", "Lechucita de las vizcacheras", "Athene cunicularia", 19, 28, { compare: "hand" }),
  S("birds", "Macá pico grueso", "Podilymbus podiceps", 31, 38),
  S("birds", "Monjita blanca", "Xolmis irupero", 18, 20, { compare: "hand" }),
  S("birds", "Naranjero", "Rauenia bonariensis", 17, 19, { compare: "hand", taxonQuery: "Pipraeidea bonariensis", taxonNote: "La combinación genérica varía entre listas; se mostrará el taxón activo recuperado." }),
  S("birds", "Paloma doméstica", "Columba livia", 29, 37, { origin: "introduced" }),
  S("birds", "Paloma picazuró", "Patagioenas picazuro", 34, 37),
  S("birds", "Pato capuchino", "Spatula versicolor", 38, 43),
  S("birds", "Pato colorado", "Spatula cyanoptera", 36, 43),
  S("birds", "Pato cutirí", "Amazonetta brasiliensis", 35, 40),
  S("birds", "Pato gargantilla", "Anas bahamensis", 38, 51),
  S("birds", "Pato maicero", "Anas georgica", 48, 55),
  S("birds", "Pato picazo", "Netta peposaca", 50, 56),
  S("birds", "Picabuey", "Machetornis rixosa", 19, 22, { compare: "hand" }),
  S("birds", "Pico de plata", "Hymenops perspicillatus", 13, 16, { compare: "hand" }),
  S("birds", "Pirincho", "Guira guira", 35, 40),
  S("birds", "Pollona azul", "Porphyrio martinica", 28, 36),
  S("birds", "Pollona negra", "Gallinula galeata", 30, 38),
  S("birds", "Reinamora grande", "Cyanoloxia brissonii", 15, 17, { compare: "hand" }),
  S("birds", "Sirirí colorado", "Dendrocygna bicolor", 45, 53),
  S("birds", "Sirirí pampa", "Dendrocygna viduata", 38, 48),
  S("birds", "Taguató", "Rupornis magnirostris", 33, 41),
  S("birds", "Tero", "Vanellus chilensis", 31, 35),
  S("birds", "Tijereta", "Tyrannus savana", 30, 38),
  S("birds", "Torcaza común", "Zenaida auriculata", 22, 28, { compare: "hand" }),
  S("birds", "Tordo músico", "Agelaioides badius", 18, 21, { compare: "hand" }),
  S("birds", "Tordo pico corto", "Molothrus rufoaxillaris", 18, 20, { compare: "hand" }),
  S("birds", "Tordo renegrido", "Molothrus bonariensis", 18, 22, { compare: "hand" }),
  S("birds", "Varillero congo", "Chrysomus ruficapillus", 16, 18, { compare: "hand" }),
  S("birds", "Verdón", "Embernagra platensis", 20, 23, { compare: "hand" }),

  // FLORA: solo árboles y palmeras arborescentes. Se excluyeron Clavito de agua y Cardo.
  S("flora", "Aligustre de China", "Ligustrum lucidum", 8, 15, { unit: "m", origin: "introduced" }),
  S("flora", "Arce plateado", "Acer saccharinum", 15, 25, { unit: "m", origin: "introduced" }),
  S("flora", "Árbol botella", "Brachychiton populneus", 10, 20, { unit: "m", origin: "introduced" }),
  S("flora", "Árbol de papel", "Cochlospermum tetraporum", 5, 12, { unit: "m" }),
  S("flora", "Cebil", "Anadenanthera colubrina", 10, 25, { unit: "m" }),
  S("flora", "Ceibo", "Erythrina crista-galli", 5, 10, { unit: "m" }),
  S("flora", "Chal chal", "Allophylus edulis", 6, 15, { unit: "m" }),
  S("flora", "Falso pimentero", "Schinus molle", 6, 15, { unit: "m" }),
  S("flora", "Fresno común", "Fraxinus excelsior", 20, 30, { unit: "m", origin: "introduced" }),
  S("flora", "Guaviyú", "Myrcianthes pungens", 6, 12, { unit: "m" }),
  S("flora", "Jabonero de China", "Koelreuteria bipinnata", 8, 12, { unit: "m", origin: "introduced" }),
  S("flora", "Jacarandá", "Jacaranda mimosifolia", 10, 20, { unit: "m" }),
  S("flora", "Lapacho rosado", "Handroanthus impetiginosus", 8, 20, { unit: "m" }),
  S("flora", "Olivo", "Olea europaea", 3, 8, { unit: "m", origin: "introduced" }),
  S("flora", "Pindó", "Syagrus romanzoffiana", 10, 20, { unit: "m" }),
  S("flora", "Tipa blanca", "Tipuana tipu", 15, 25, { unit: "m" })
];

