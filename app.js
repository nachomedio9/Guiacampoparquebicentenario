(() => {
  "use strict";

  const config = window.GUIDE_CONFIG;
  const species = [...window.SPECIES].sort((a, b) => {
    const category = config.categoryOrder.indexOf(a.category) - config.categoryOrder.indexOf(b.category);
    return category || a.common.localeCompare(b.common, "es", { sensitivity: "base" });
  });

  const book = document.querySelector("#book");
  const shell = document.querySelector("#bookShell");
  const spiral = document.querySelector("#spiral");
  const flipLayer = document.querySelector("#flipLayer");
  const prevButton = document.querySelector("#prevPage");
  const nextButton = document.querySelector("#nextPage");
  const counter = document.querySelector("#pageCounter");
  const spreadTitle = document.querySelector("#spreadTitle");
  const loadingBanner = document.querySelector("#loadingBanner");
  const cardTemplate = document.querySelector("#speciesCardTemplate");
  const drawer = document.querySelector("#indexDrawer");
  const scrim = document.querySelector("#scrim");
  const photoViewer = document.querySelector("#photoViewer");
  const photoViewerImage = document.querySelector("#photoViewerImage");
  const photoViewerTitle = document.querySelector("#photoViewerTitle");
  const searchBox = document.querySelector("#speciesSearchBox");
  const narrowReader = window.matchMedia("(max-width: 680px)");
  const conservationLabels = {
    LC: "Preocupación menor", NT: "Casi amenazada", VU: "Vulnerable", EN: "En peligro",
    CR: "En peligro crítico", DD: "Datos insuficientes", NE: "No evaluada"
  };

  // These outlines follow the five symbols on the illustrated observation page.
  const icons = {
    amphibians: `<svg viewBox="0 0 58 40" aria-hidden="true" focusable="false">
      <path fill="currentColor" fill-rule="evenodd" d="
        M14,1.9 11.4,3 9.5,5 8.6,8 9.5,12 5,16 1.9,21 3,25.5 7.6,30 7.3,31 4,34 5,36.8 10,37.1 12,38.3 17,34.4 23,37.4 31,38.2 36,37.1 42,34.6 45,38 47,38.6 49,36.6 52,36.9 53.6,36 54,34.3 50.9,30 55,25 56.1,21 54.1,17 49.2,12 49.7,7 48,3.6 45,1.8 42,1.8 39.5,3 36.1,7 35,7.4 23,7.4 19,2.8z
        M15,4 13,4.5 11.6,6 11.4,10 13,11.6 15,11.5 17,7.8 18,9 17.2,12 14,14.1 12,13.8 7,17.5 4.5,21 6,22.6 23,27.3 30,27.7 41,26.3 53.2,22 53.5,21 52.5,19 47,13.3 42,13.1 40.3,11 40,9.2 41,7.5 43,11.6 45,11.5 46.7,10 47.3,7 45,4.3 42,4.3 37,9.3 27,9.6 21,9.5 18,5.2z
        M6,24.6 5.4,25 5.6,26 10.2,30 6.5,34 7,35.1 9,34.7 12,35.3 17,31.6 22,34.5 28,36.2 34,35.5 42,31.9 46,35.7 49,34.6 51.2,35 51.3,34 48.4,30 51.5,26 51,25.4 38.6,29 29,29.8 16,28.1z
      "/>
    </svg>`,
    reptiles: `<svg viewBox="0 0 64 46" aria-hidden="true" focusable="false">
      <path fill="currentColor" fill-rule="evenodd" d="
        M54,2 50,2.6 47.2,4 37,14.6 24,24.6 23,24.9 21.2,23 20,22.8 17.3,24 16,26.4 11,27.7 10,27.6 9,26.4 7.8,27 7.6,29 9,30.4 16,27.4 22,27.1 24.8,26 33,21 37,17.7 49,5.5 52,4.3 56,4.2 59,5.3 59.7,6 59.6,8 54,12.4 49,12.4 48.1,13 48.9,16 47,24 47.6,27 48.6,28 48.7,29 48,29.5 46,29.1 44.4,24 43,24 36,29.3 28,33 23.8,40 25,42 23,42.4 22,41 23,36 22,34.7 9,34.5 7,33.5 4.5,31 4.1,27 6,23.9 7,23.3 9,23.5 10,25.7 12.3,25 12,23.5 10.6,22 7,20.9 4,22.6 1.8,26 1.6,29 3,32.7 5.6,35 9,36.3 20,36.8 20.9,38 19.7,41 20,43 24,44.7 26,43.6 27,42.1 30,43.3 31,42.6 31,41.5 27,39.8 26.5,39 29,35 37,31.3 42,27.8 43,28 45,31.5 50,31.3 52,33.2 53,33 54.2,32 54,31 51.6,29 52,28.3 54,28.8 55,28 53,26.5 50,26.5 49,25 51.3,16 52,14.9 55.9,14 60,11 62.2,7 61.8,5 60,2.9z
        M19,24.7 19,26.7 20,26.5 20.5,25z
      "/>
    </svg>`,
    mammals: `<svg viewBox="0 0 48 45" aria-hidden="true" focusable="false">
      <path fill="currentColor" fill-rule="evenodd" d="
        M6,2 4.8,4 3.8,9 3.9,12 5.7,18 2.6,23 1.3,27 1.7,30 3,31.4 9,32.5 14,34.5 19.2,41 24,43 27,42.1 29,40.5 33,34.8 38,32.4 44,31.2 45.2,30 46,26.6 44.3,22 41.7,18 43.2,13 43.5,8 43,4.3 41.4,2 39,1.7 35,3.7 29,9.1 24,8.6 18,9.2 14,4.9 11,2.7 9,1.7z
        M8,3.8 6.4,7 6.5,14 8,15.9 8.8,15 9,9.8 10.2,10 12.2,14 5.5,23 3.9,27 3.9,28 5,28.9 12,30.7 16,32.8 18.3,35 20.3,39 24,40.7 27,39.2 29,35.1 31.4,33 38,29.9 42,29.3 43.6,28 43.5,26 41.4,22 34.8,14 36.9,10 38,9.3 38.5,10 38.5,15 39,15.4 40.1,14 41.3,9 40,4.3 39,4.1 35,6.7 31,11.5 22,11.1 17,12.3 15.9,12 14.5,9 11.7,6z
        M15,24.9 14.3,26 19,28.3 20.2,28 20,26.6 18,25z
        M31,24.7 28.8,26 28,28.1 29,28.4 32.6,26 33.3,25z
      "/>
    </svg>`,
    birds: `<svg viewBox="0 0 52 43" aria-hidden="true" focusable="false">
      <path fill="currentColor" fill-rule="evenodd" d="
        M11,1.7 9,2.8 7,5.4 2.7,6 1.3,8 2,9.2 6.7,11 9.4,14 10,21.8 13,27.4 16,30.3 23,33.1 23.5,34 21.6,38 18.7,40 18.2,41 19,41.7 28,41.2 32,34.7 44,33.1 50,29.6 50.4,28 49.5,27 41,22.4 34,16.8 26.3,12 23.3,6 20.6,3 16,1.2z
        M12,3.6 9,7.1 5.6,8 9.5,10 12.1,13 12.7,22 14.9,26 17,28 21,30.3 25,31.4 34,32.4 42,31.4 46.9,29 46.8,28 39.5,24 24,13.2 21.2,7 19,4.6 16,3.3z
        M14,6.8 14,8 15,8.4 15.3,7z
        M19,17.7 18.6,21 22,25.2 29.1,28 33.7,28 33,27.3 27,26.3 23,24.1 20.9,22 19.8,20 20,18z
        M27,33.6 23.4,39 24,40.4 27,39.1 28.3,37 29,35 28.5,34z
      "/>
    </svg>`,
    flora: `<svg viewBox="0 0 48 49" aria-hidden="true" focusable="false">
      <path fill="currentColor" fill-rule="evenodd" d="
        M23,2 20,4.1 18.5,7 17.8,10 18,15.7 14,13 10,11.5 5,11.7 3,13.6 2.5,17 4,20 6,22.1 10.9,25 6,26.8 3.1,29 1.2,33 2,36.3 6,38.4 10.9,38 16,35.2 16.7,36 16.7,41 17.7,44 19.3,46 22,47 25,46.1 27,43.5 28,35.7 31.9,39 35,40.3 39,40.7 42.8,39 44.1,36 43.3,32 41.9,30 35.7,26 42.8,23 45.3,20 46.1,17 44.3,13 41,11.9 35,12.8 31,15.5 30.5,15 30.8,9 29,4.1 26,2z
        M23,4.7 20.7,8 20.1,12 21.7,18 23,19.7 24,19.9 25,19.7 26.5,18 28.2,13 28.4,10 27.6,7 26,5 25,4.5z
        M7,13.8 5.4,15 5.2,16 7,19.2 10,21.4 15,23.5 17,23.9 18.6,23 19.3,22 18.3,20 13,15.5 9,13.6z
        M37,14.6 30.7,19 28.9,22 29.6,23 33,23.4 38,22.6 42.1,20 43.4,18 43,15.4 41,14.4z
        M22,22.9 20.2,25 20.9,27 24,28.3 26.1,27 26.8,25 26,23.4 24,22.3z
        M15,25.8 6,30 4,33 4.6,35 7,35.9 11,35.5 16,32.6 18.4,30 18.4,29 13.5,30 13.6,29 16.8,27 16.7,26z
        M30,26.8 29.3,28 31.7,30 31,30.4 28,29.4 27.1,30 27.3,31 35,37.7 38,38.5 40,37.8 41.4,35 39.9,32 37,29.5z
        M22,30.2 20.5,32 19.3,38 19.8,42 22,44.5 24.4,43 25.5,37 24.3,31z
      "/>
    </svg>`
  };

  const spreads = [];
  let currentSpread = 0;
  let pageNumber = 1;
  let activeLeaf = 0;
  let touchStart = null;

  function addCover() {
    const element = document.createElement("article");
    element.className = "approved-cover";
    element.innerHTML = '<img src="assets/paginas/01_portada.png" alt="Portada de la guía de campo">';
    spreads.push({ title: "Portada", slug: "portada", kind: "cover", element });
  }

  // Source rectangles use pixels in the original artwork, independently for each leaf.
  function sourceArtwork(src, label, dimensions, [x, y, width, height]) {
    const image = document.createElement("img");
    image.src = src;
    image.alt = label;
    image.className = "leaf-art";
    image.style.setProperty("--source-width", `${dimensions[0] / width * 100}%`);
    image.style.setProperty("--source-height", `${dimensions[1] / height * 100}%`);
    image.style.setProperty("--source-left", `${-x / width * 100}%`);
    image.style.setProperty("--source-top", `${-y / height * 100}%`);
    return image;
  }

  function addIllustratedSpread(title, slug, src, dimensions, leaves, bodyStarts = []) {
    const element = document.createElement("article");
    element.className = "dynamic-spread illustrated-spread";
    leaves.forEach(([label, x, y, width, height, unnumbered, renderBody], index) => {
      const leaf = page(index === 0 ? "left" : "right", null, unnumbered);
      const content = leaf.querySelector(".page-content");
      if (unnumbered) leaf.classList.add("back-cover");
      if (renderBody) {
        renderBody(content);
      } else {
        leaf.classList.add("illustrated-leaf");
        content.append(sourceArtwork(src, label, dimensions, [x, y, width, height]));
      }
      if (renderBody || bodyStarts[index] !== undefined) {
        leaf.classList.add("opening-leaf");
        if (!renderBody) leaf.style.setProperty("--opening-art-top", `${(bodyStarts[index] - y) / height * 100}%`);
        const header = document.createElement("header");
        header.className = "park-spread-heading";
        const heading = document.createElement("h2");
        heading.textContent = label;
        header.append(heading);
        leaf.prepend(header);
      }
      element.append(leaf);
    });
    spreads.push({ title, slug, kind: "dynamic", element });
  }

  function renderGuideContents(content) {
    content.classList.add("guide-contents");
    content.innerHTML = `
      <nav class="guide-contents-index" aria-label="Categorías de la guía"></nav>
      <section class="guide-contents-conservation" aria-labelledby="guide-conservation-title">
        <h3 class="category-banner" id="guide-conservation-title">Estado de conservación</h3>
        <dl>${Object.entries(conservationLabels).map(([code, label]) => `
          <div><dt class="conservation-mark status-${code.toLowerCase()}">${code}</dt><dd>${label}</dd></div>
        `).join("")}</dl>
      </section>
      <div class="guide-contents-practices"></div>
    `;
    content.querySelector(".guide-contents-practices").append(sourceArtwork(
      "assets/paginas/02_como_usar_indice.png", "Buenas prácticas: observá a distancia, evitá alimentar a la fauna y no recolectes plantas.",
      [1774, 887], [954, 636, 768, 197]
    ));
  }

  function renderIntroduction(content) {
    content.classList.add("park-intro");
    content.innerHTML = `
      <img class="park-intro-photo" src="assets/paginas/introduccion-ingreso.png" alt="Ingreso principal del Parque del Bicentenario, con su pórtico rojo, la fuente y los cerros al fondo">
      <p class="park-intro-welcome">En el Parque del Bicentenario, la laguna, los pastizales y las arboledas ofrecen distintas oportunidades para observar la naturaleza. Esta guía te acompaña a reconocer la fauna y la flora del parque durante tus recorridos.</p>
      <div class="park-intro-actions">
        <section>
          <h3 class="category-banner"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 6C9 3 5 3 2 5v14c4-2 7-2 10 0 3-2 6-2 10 0V5c-3-2-7-2-10 1Zm0 0v13"/></svg>Conocer</h3>
          <p>Reconocé especies por su forma, sus colores o sus sonidos.</p>
        </section>
        <section>
          <h3 class="category-banner"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="m2.4 13 2.2-6a2.5 2.5 0 0 1 4.8.6l.6 6.4m11.6-1-2.2-6a2.5 2.5 0 0 0-4.8.6l-.6 6.4m-4-2h4"/></svg>Observar</h3>
          <p>Prestá atención a las orillas, las copas de los árboles y los claros del pastizal.</p>
        </section>
        <section>
          <h3 class="category-banner"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21v-8C12 6 16 3 22 3c0 7-3 11-10 11C5 14 2 10 2 5c6 0 10 3 10 8"/></svg>Cuidar</h3>
          <p>Observá desde los senderos y dejá que los animales sigan su actividad.</p>
        </section>
      </div>
      <aside class="park-intro-prompt"><strong>En tu próxima visita</strong><p>Detenete un minuto cerca de la laguna. ¿Qué escuchás antes de ver?</p></aside>
    `;
  }

  function renderParkLocation(content) {
    content.classList.add("park-location");
    content.innerHTML = `
      <div class="park-location-maps">
        <figure class="park-location-country">
          <h3 class="category-banner">Argentina</h3>
          <div class="park-location-country-frame"><div class="park-location-country-art"></div></div>
        </figure>
        <figure class="park-location-province">
          <h3 class="category-banner">Salta</h3>
          <img src="assets/paginas/ubicacion-salta.png" alt="Contorno oficial de la provincia de Salta con un punto en la ubicación del parque, cerca de la capital">
        </figure>
        <figure class="park-location-site">
          <h3 class="category-banner">Parque del Bicentenario</h3>
          <img src="assets/paginas/ubicacion-parque.png" alt="Contorno del Parque del Bicentenario según el archivo KMZ, orientado al norte">
        </figure>
      </div>
      <p class="park-location-map-note">Mapas de ubicación · Escalas independientes</p>
      <section class="park-location-profile">
        <h3 class="category-banner">Contexto regional</h3>
        <p class="park-location-profile-label">Perfil altitudinal de Salta · Corte oeste–este a 24,73° S</p>
        <img src="assets/paginas/perfil-altitudinal-salta.png" alt="Perfil de elevación de Salta de oeste a este. El Parque del Bicentenario está marcado a 1.234 metros sobre el nivel del mar, en el Valle de Lerma.">
        <ul class="park-location-legend" aria-label="Ecorregiones del corte">
          <li style="--region:#827899">Altos Andes</li>
          <li style="--region:#b68b4e">Puna</li>
          <li style="--region:#9c693d">Monte de Sierras y Bolsones</li>
          <li style="--region:#2d7450">Yungas</li>
          <li style="--region:#759441">Chaco Seco</li>
        </ul>
      </section>
    `;
    content.querySelector(".park-location-country-art").append(sourceArtwork(
      "assets/paginas/03_introduccion_ubicacion.png", "Mapa ilustrativo de Argentina con Salta destacada",
      [1774, 887], [974, 257, 170, 267]
    ));
  }

  function addParkWalkSpread() {
    const element = document.createElement("article");
    element.className = "dynamic-spread illustrated-spread";
    const left = page("left");
    const content = left.querySelector(".page-content");
    content.classList.add("park-walk");
    content.innerHTML = `
      <header class="park-spread-heading"><h2>Recorrer el parque</h2></header>
      <div class="park-walk-cards">
        <section class="park-walk-card park-walk-water">
          <img src="assets/paginas/recorrer-laguna-orilla.jpg" alt="Un ave en el agua de la laguna, entre bancos de vegetación">
          <div class="park-walk-copy">
            <h3 class="category-banner">
              <svg viewBox="0 0 48 36" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M3 8c7-7 14 7 21 0s14 7 21 0M3 18c7-7 14 7 21 0s14 7 21 0M3 28c7-7 14 7 21 0s14 7 21 0"/></svg>
              Laguna y paseo de aves
            </h3>
            <p><strong>Seguí el Sendero de las Aves junto a la laguna.</strong> Mirá la vegetación de la orilla y hacé pausas para escuchar a las aves y a los anfibios del parque.</p>
          </div>
        </section>
        <section class="park-walk-card park-walk-floral">
          <img src="assets/paginas/recorrer-rosas-del-paseo.jpg" alt="Rosas en flor en el Paseo Floral">
          <div class="park-walk-copy">
            <h3 class="category-banner">${icons.flora} Paseo Floral</h3>
            <p><strong>Buscá los canteros del sector norte.</strong> Fijate qué plantas están en flor y qué insectos las visitan.</p>
          </div>
        </section>
        <section class="park-walk-card park-walk-grass">
          <img src="assets/paginas/recorrer-pastizal-y-bosque.jpg" alt="Pastizal y arboleda del Parque Nacional Campos del Tuyú, foto de referencia">
          <div class="park-walk-copy">
            <h3 class="category-banner">
              <svg viewBox="0 0 48 36" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 33C24 20 18 10 12 5c2 10 2 17 3 28M24 33c1-13 5-21 12-28-1 9-3 17-4 28M15 33C12 24 8 19 3 16c3 7 4 12 5 17m24 0c4-9 8-14 13-17-3 7-4 12-5 17M7 33h34"/></svg>
              Pastizal y bosque nativo
            </h3>
            <p><strong>Buscá el Bosquecillo natural en el mapa.</strong> Desde el camino, mirá cómo cambian la vegetación y las aves entre los pastos y los árboles.</p>
          </div>
        </section>
      </div>
      <p class="park-walk-map-note">Ubicá estos lugares en el mapa de la página 06 <span aria-hidden="true">→</span></p>
    `;

    const right = page("right");
    right.classList.add("illustrated-leaf");
    const mapContent = right.querySelector(".page-content");
    mapContent.classList.add("park-map");
    mapContent.innerHTML = `
      <header class="park-spread-heading"><h2>Mapa ilustrativo</h2></header>
      <p class="park-map-subtitle">Parque del Bicentenario · Salta</p>
      <div class="park-map-image">
        <img src="assets/paginas/04_mapa_ilustrativo_lectura.png" alt="Mapa orientativo del Parque del Bicentenario. Sin escala.">
        <span class="park-map-north" role="img" aria-label="Norte hacia arriba">N</span>
      </div>
    `;
    element.append(left, right);
    spreads.push({ title: "Mapa y rutas ilustrativas", slug: "mapa", kind: "dynamic", element });
  }

  function page(side, categoryKey, unnumbered = false) {
    const element = document.createElement("section");
    element.className = `guide-page ${side}`;
    if (categoryKey) element.style.setProperty("--category", config.categories[categoryKey].color);
    element.innerHTML = '<div class="page-content"></div>';
    if (!unnumbered) {
      const number = document.createElement("span");
      number.className = "page-number";
      number.textContent = String(pageNumber++).padStart(2, "0");
      element.append(number);
    }
    return element;
  }

  function compactDescription(item) {
    const entry = window.GUIDE_FIELD_NOTES?.[item.scientific];
    if (entry) return entry.description;
    if (item.description && !item.description.startsWith("Ficha inicial")) return item.description;
    if (item.category === "flora") return "Árbol incluido en el relevamiento preliminar del parque.";
    if (item.category === "birds") return "Ave incluida en el listado preliminar de observación del parque.";
    if (item.category === "mammals") return "Mamífero registrado para la guía; comportamiento local a validar.";
    if (item.category === "reptiles") return "Reptil del listado preliminar; identificación y presencia a validar.";
    return "Anfibio del listado preliminar; rasgos y registros locales a validar.";
  }

  function compactHabitat(item) {
    return window.GUIDE_FIELD_NOTES?.[item.scientific]?.habitat ||
      item.habitat || config.categories[item.category].habitat;
  }

  const framedPhotos = {
    "Caracara plancus": "assets/paginas/carancho.jpg",
    "Phyllomedusa sauvagii": "assets/paginas/rana-mono.jpg",
    "Cyanoloxia brissonii": "assets/paginas/reinamora.jpg"
  };
  const treePhotos = {
    "Jacaranda mimosifolia": {
      tree: "assets/paginas/jacaranda-arbol.jpg",
      detail: "assets/paginas/jacaranda-detalle.jpg",
      detailAlt: "Flores y hojas del jacarandá"
    },
    ...window.ADDITIONAL_TREE_PHOTOS
  };

  const amphibianMedia = window.AMPHIBIAN_MEDIA || {};
  const reptileMedia = window.REPTILE_MEDIA || {};
  const mammalMedia = window.MAMMAL_MEDIA || {};
  const birdMedia = window.BIRD_MEDIA || {};
  const localSoundCopies = window.GUIDE_SOUND_COPIES || {};
  const mediaLicenses = {
    cc0: ["CC0", "https://creativecommons.org/publicdomain/zero/1.0/"],
    "cc-by": ["CC BY", "https://creativecommons.org/licenses/by/4.0/"],
    "cc-by-sa": ["CC BY-SA", "https://creativecommons.org/licenses/by-sa/4.0/"],
    "cc-by-sa-3.0": ["CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"]
  };

  function addMediaCredits(list, media) {
    for (const item of species) {
      const { credits, record } = media[item.scientific] || {};
      if (!credits?.length) continue;
      const row = document.createElement("li");
      row.append(`${item.common} `);
      for (const [index, credit] of credits.entries()) {
        if (index > 0) row.append(" · ");
        const source = document.createElement("a");
        source.href = credit.source;
        source.textContent = `${credit.role} (${credit.attribution})`;
        row.append(source);
        const license = mediaLicenses[credit.license];
        if (license) {
          const link = document.createElement("a");
          link.href = license[1];
          link.textContent = license[0];
          row.append(" · ", link);
        }
        if (credit.place) row.append(` · ${credit.place}`);
      }
      if (record) {
        const evidence = document.createElement("a");
        evidence.href = record;
        evidence.textContent = "Registro en los alrededores";
        row.append(" · ", evidence);
      }
      list.append(row);
    }
  }

  function createSpeciesCard(item) {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    const category = config.categories[item.category];
    card.style.setProperty("--category", category.color);
    card.dataset.query = item.taxonQuery;
    card.dataset.category = item.category;
    card.dataset.scientific = item.scientific;
    if (item.common.length > 24) card.classList.add("long-name");
    if (item.common.length > 32) card.classList.add("very-long-name");
    card.querySelector(".category-glyph").innerHTML = icons[item.category];
    card.querySelector("h3").textContent = item.common;
    card.querySelector(".scientific").textContent = item.scientific;
    const treePhoto = treePhotos[item.scientific];
    const conservation = window.CONSERVATION_STATUS?.[item.scientific] || birdMedia[item.scientific]?.conservation ||
      treePhoto?.conservation ||
      { status: "NE", authority: "Sin evaluación global recuperada" };
    const conservationMark = card.querySelector(".conservation-mark");
    const status = conservation.status || "NE";
    conservationMark.textContent = status;
    conservationMark.classList.add(`status-${status.toLowerCase()}`);
    conservationMark.title = `${conservationLabels[status] || status} · ${conservation.authority || "IUCN"}`;
    conservationMark.setAttribute("aria-label", `${status} · ${conservationLabels[status] || status}`);
    card.dataset.conservationUrl = conservation.url || "";
    card.querySelector(".species-description").textContent = compactDescription(item);
    card.querySelector(".habitat").textContent = compactHabitat(item);
    const photo = card.querySelector(".species-photo");
    const zoom = card.querySelector(".photo-zoom");
    photo.alt = item.common;
    bindPhotoZoom(zoom, photo, item.common);
    photo.src = placeholderSvg(item.category, item.common);
    const media = amphibianMedia[item.scientific] || reptileMedia[item.scientific] ||
      mammalMedia[item.scientific] || birdMedia[item.scientific];
    const framedPhoto = treePhoto?.tree || media?.photo || framedPhotos[item.scientific];
    if (framedPhoto) {
      photo.src = framedPhoto;
      zoom.hidden = false;
      if (media?.photoAlt) photo.alt = media.photoAlt;
      photo.classList.add("photo-full");
      photo.parentElement.classList.add("photo-with-background");
      photo.parentElement.style.setProperty("--photo-background", `url("${framedPhoto}")`);
    }
    if (treePhoto) {
      photo.alt = treePhoto.treeAlt || `Porte del árbol: ${item.common}`;
      photo.parentElement.classList.add("tree-photo");
      const detail = document.createElement("img");
      detail.className = "tree-photo-detail";
      detail.src = treePhoto.detail;
      detail.alt = treePhoto.detailAlt;
      detail.loading = "lazy";
      const detailZoom = zoom.cloneNode(true);
      detailZoom.classList.add("photo-zoom-detail");
      bindPhotoZoom(detailZoom, detail, `${item.common} · detalle`);
      photo.parentElement.append(detail, detailZoom);
    }
    const origin = card.querySelector(".origin-tag");
    if (item.origin === "introduced") {
      origin.hidden = false;
      origin.textContent = item.category === "flora" ? "NO NATIVA" : "INTRODUCIDA";
    }
    const note = card.querySelector(".taxon-note");
    if (item.taxonNote) { note.hidden = false; note.textContent = item.taxonNote; }
    const soundButton = card.querySelector(".sound-button");
    if (item.category === "reptiles" || item.category === "flora" || (amphibianMedia[item.scientific] && !media.sound)) {
      soundButton.remove();
    } else {
      soundButton.addEventListener("click", () => toggleSound(card));
      if (media?.sound) {
        const recording = media.credits.find(credit => credit.role === "Canto");
        setCardSound(card, media.sound, recording.attribution);
      }
    }
    if (treePhoto || (media?.photo && item.category !== "mammals")) card.dataset.hydrated = "true";
    return card;
  }

  function bindPhotoZoom(button, image, label) {
    button.setAttribute("aria-label", `Ampliar fotografía de ${label}`);
    button.addEventListener("click", () => {
      if (photoViewer.open || !image.naturalWidth) return;
      photoViewerTitle.textContent = label;
      photoViewerImage.alt = image.alt;
      photoViewerImage.src = image.dataset.fullPhoto || image.currentSrc || image.src;
      photoViewerImage.onerror = () => {
        photoViewerImage.onerror = null;
        photoViewerImage.src = image.currentSrc || image.src;
      };
      photoViewer.showModal();
    });
  }

  function placeholderSvg(categoryKey, name) {
    const color = config.categories[categoryKey].color.replace("#", "%23");
    const text = encodeURIComponent(name);
    return `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 220'><rect width='320' height='220' fill='%23dce9dd'/><rect x='8' y='8' width='304' height='204' rx='10' fill='none' stroke='${color}' stroke-width='4'/><text x='160' y='104' text-anchor='middle' font-family='Arial' font-weight='bold' font-size='18' fill='${color}'>${text}</text><text x='160' y='132' text-anchor='middle' font-family='Arial' font-size='13' fill='%23405b46'>Cargando fotografía…</text></svg>`;
  }

  function speciesPage(side, categoryKey, items) {
    const result = page(side, categoryKey);
    const content = result.querySelector(".page-content");
    content.className = "page-content species-list";
    items.forEach(item => content.append(createSpeciesCard(item)));
    return result;
  }

  function categoryOpener(categoryKey, firstItem) {
    const category = config.categories[categoryKey];
    const result = page("pending", categoryKey);
    result.classList.add("category-opener-page");
    result.querySelector(".page-content").innerHTML = `<div class="category-photo"><img class="category-hero" data-query="${firstItem.taxonQuery}" src="${placeholderSvg(categoryKey, category.label)}" alt="${category.label}"></div><div class="category-banner category-ribbon">${icons[categoryKey]}<strong>${category.label}</strong></div><div class="category-circles" aria-hidden="true"><i></i><i></i><i></i></div>`;
    if (categoryKey === "birds") {
      const photo = result.querySelector(".category-hero");
      photo.src = "assets/paginas/chaja.jpg";
      photo.alt = "Chajá en un pastizal";
      delete photo.dataset.query;
    }
    return result;
  }

  function buildCategorySpreads() {
    const pages = [];
    config.categoryOrder.forEach(categoryKey => {
      const category = config.categories[categoryKey];
      const group = species.filter(item => item.category === categoryKey);
      const coverSpecies = group.find(item => item.scientific === category.coverSpecies) || group[0];
      pages.push({ element: categoryOpener(categoryKey, coverSpecies), title: category.label, slug: categoryKey, cover: true });
      for (let cursor = 0; cursor < group.length; cursor += 2) {
        pages.push({ element: speciesPage("pending", categoryKey, group.slice(cursor, cursor + 2)), title: category.label, slug: `${categoryKey}-${cursor}`, cover: false });
      }
    });

    for (let index = 0; index < pages.length; index += 2) {
      const left = pages[index];
      const right = pages[index + 1];
      if (!right) {
        left.element.classList.replace("pending", "right");
        const element = document.createElement("article");
        element.className = "single-leaf-spread";
        element.append(left.element);
        spreads.push({ title: left.title, slug: left.slug, kind: "single", element });
        break;
      }
      left.element.classList.remove("pending", "right");
      left.element.classList.add("left");
      right.element.classList.remove("pending", "left");
      right.element.classList.add("right");
      const element = document.createElement("article");
      element.className = "dynamic-spread";
      element.append(left.element, right.element);
      const primary = left.cover ? left : (right.cover ? right : left);
      spreads.push({ title: primary.title, slug: primary.slug, kind: "dynamic", element });
    }
  }

  function buildBook() {
    addMediaCredits(document.querySelector("#treePhotoCredits"), treePhotos);
    addMediaCredits(document.querySelector("#amphibianMediaCredits"), amphibianMedia);
    addMediaCredits(document.querySelector("#reptileMediaCredits"), reptileMedia);
    addMediaCredits(document.querySelector("#mammalMediaCredits"), mammalMedia);
    addMediaCredits(document.querySelector("#birdMediaCredits"), { ...birdMedia, ...localSoundCopies });
    addCover();
    const openingSize = [1774, 887];
    addIllustratedSpread("Cómo usar la guía", "como-usar", "assets/paginas/02_como_usar_indice.png", openingSize, [
      ["Cómo usar esta guía", 8, 91, 838, 791], ["Contenido", null, null, null, null, false, renderGuideContents]
    ], [181]);
    addIllustratedSpread("Introducción y ubicación", "introduccion", null, null, [
      ["Introducción", null, null, null, null, false, renderIntroduction],
      ["Dónde estamos", null, null, null, null, false, renderParkLocation]
    ]);
    addParkWalkSpread();
    addIllustratedSpread("Ambientes y cuándo observar", "ambientes", "assets/paginas/05_ambientes_observar.png", openingSize, [
      ["Ambientes del parque", 12, 12, 833, 861], ["Cuándo observar", 929, 12, 830, 861]
    ], [138, 104]);
    spreads[spreads.length - 1].element.querySelector(".left").classList.add("park-environments");
    buildCategorySpreads();
    const closingArt = "assets/paginas/99_registro_fuentes_contratapa.png";
    const closingSize = [1086, 1448];
    addIllustratedSpread("Registro de campo", "registro", closingArt, closingSize, [
      ["Mi registro de campo", 22, 134, 496, 616], ["Lista de avistamientos", 570, 134, 494, 616]
    ]);
    addIllustratedSpread("Fuentes y contratapa", "creditos", closingArt, closingSize, [
      ["Fuentes y créditos", 22, 792, 496, 628], ["Contratapa", 570, 792, 494, 628, true]
    ]);
    const guideContents = spreads.find(spread => spread.slug === "como-usar").element.querySelector(".guide-contents-index");
    config.categoryOrder.forEach(key => {
      const target = spreads.findIndex(spread => spread.slug === key);
      const folio = spreads[target].element.querySelector(".category-opener-page .page-number").textContent;
      const link = document.createElement("button");
      link.type = "button";
      link.style.setProperty("--category", config.categories[key].color);
      link.innerHTML = `<span class="category-banner">${icons[key]} ${key === "flora" ? "Flora" : config.categories[key].label}</span><span class="guide-contents-folio">PÁG. ${folio}</span>`;
      link.setAttribute("aria-label", `Ir a ${config.categories[key].label}, página ${folio}`);
      const opener = spreads[target].element.querySelector(".category-opener-page");
      link.addEventListener("click", () => goTo(target, undefined, opener.classList.contains("right") ? 1 : 0));
      guideContents.append(link);
    });
    spiral.replaceChildren(...Array.from({ length: 16 }, () => document.createElement("i")));
    buildIndex();
    buildSpeciesSearch();
    render();
  }

  function buildIndex() {
    const nav = document.querySelector("#spreadIndex");
    nav.replaceChildren();
    const seen = new Set();
    spreads.forEach((spread, index) => {
      if (seen.has(spread.title)) return;
      seen.add(spread.title);
      const button = document.createElement("button");
      button.type = "button";
      const opener = spread.element.querySelector(".category-opener-page");
      const folio = (opener?.querySelector(".page-number") || spread.element.querySelector(".page-number"))?.textContent || "";
      button.innerHTML = `<span>${spread.title}</span><b>${folio}</b>`;
      const leaf = opener?.classList.contains("right") ? 1 : 0;
      button.addEventListener("click", () => { closeDrawer(); goTo(index, undefined, leaf); });
      nav.append(button);
    });
  }

  function buildSpeciesSearch() {
    const input = document.querySelector("#speciesSearch");
    const results = document.querySelector("#speciesSearchResults");
    const normalize = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const pages = new Map();
    spreads.forEach(({ element }, index) => {
      [...element.querySelectorAll(":scope > .guide-page")].forEach((page, leaf) => {
        for (const card of page.querySelectorAll(".species-card")) {
          pages.set(card.dataset.scientific, { index, leaf, card, folio: page.querySelector(".page-number").textContent });
        }
      });
    });
    const entries = species.filter(item => pages.has(item.scientific)).map(item => ({
      ...item,
      searchText: normalize(`${item.common} ${item.scientific}`),
      ...pages.get(item.scientific)
    }));
    const hide = () => { results.hidden = true; };
    const update = () => {
      results.replaceChildren();
      const query = normalize(input.value.trim());
      results.hidden = !query;
      if (!query) return;
      const words = query.split(/\s+/);
      const matches = entries.filter(item => words.every(word => item.searchText.includes(word)));
      if (!matches.length) {
        results.append(Object.assign(document.createElement("p"), { textContent: "No se encontraron especies." }));
        return;
      }
      for (const item of matches.slice(0, 40)) {
        const button = document.createElement("button");
        button.type = "button";
        const name = Object.assign(document.createElement("strong"), { textContent: item.common });
        const scientific = Object.assign(document.createElement("i"), { textContent: item.scientific });
        const location = Object.assign(document.createElement("small"), {
          textContent: `${config.categories[item.category].label} · pág. ${item.folio}`
        });
        button.append(name, scientific, location);
        button.addEventListener("click", () => {
          closeDrawer();
          goTo(item.index, undefined, item.leaf);
          input.value = "";
          hide();
          const heading = item.card.querySelector("h3");
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
          if (narrowReader.matches) item.card.scrollIntoView({ block: "nearest" });
        });
        results.append(button);
      }
      if (matches.length > 40) {
        results.append(Object.assign(document.createElement("p"), { textContent: "Escribí más letras para acotar la búsqueda." }));
      }
    };
    input.addEventListener("input", update);
    input.addEventListener("focus", update);
    searchBox.addEventListener("focusout", event => { if (!searchBox.contains(event.relatedTarget)) hide(); });
    document.addEventListener("pointerdown", event => { if (!searchBox.contains(event.target)) hide(); });
    searchBox.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        input.focus();
        hide();
      } else if (!results.hidden && ["ArrowDown", "ArrowUp", "Enter"].includes(event.key)) {
        if (event.key === "Enter" && event.target !== input) return;
        const buttons = [...results.querySelectorAll("button")];
        const current = buttons.indexOf(event.target);
        event.preventDefault();
        if (event.key === "ArrowDown") buttons[current + 1]?.focus();
        if (event.key === "ArrowUp") (buttons[current - 1] || input).focus();
        if (event.key === "Enter") buttons[0]?.click();
      }
    });
  }

  function leaves(spread) {
    return [...spread.element.querySelectorAll(":scope > .guide-page")];
  }

  function render() {
    const spread = spreads[currentSpread];
    const mobile = narrowReader.matches;
    const pages = leaves(spread);
    const current = pages[activeLeaf];
    pages.forEach((page, index) => { page.hidden = mobile && index !== activeLeaf; });
    book.replaceChildren(spread.element);
    shell.dataset.kind = spread.kind;
    shell.dataset.layout = mobile ? "leaf" : "spread";
    shell.dataset.page = current?.querySelector(".species-list") ? "species" : "fixed";
    spiral.hidden = mobile || spread.kind === "cover";
    spreadTitle.textContent = (mobile && current?.querySelector(".park-spread-heading h2")?.textContent) || spread.title;
    const folio = current?.querySelector(".page-number")?.textContent;
    counter.textContent = mobile ? (folio ? `Pág. ${folio}` : "") : `${currentSpread + 1} / ${spreads.length}`;
    prevButton.disabled = currentSpread === 0 && (!mobile || activeLeaf === 0);
    nextButton.disabled = currentSpread === spreads.length - 1 && (!mobile || activeLeaf >= pages.length - 1);
    hydrateSpread((mobile && current) || spread.element);
    fitFieldNotes();
  }

  function fitFieldNotes() {
    for (const paragraph of book.querySelectorAll(".species-copy section p")) {
      paragraph.style.removeProperty("font-size");
      if (narrowReader.matches || paragraph.closest(".guide-page").hidden) continue;
      const label = paragraph.previousElementSibling;
      const section = paragraph.parentElement;
      const style = getComputedStyle(paragraph);
      const base = parseFloat(style.fontSize);
      const padding = parseFloat(getComputedStyle(section).paddingBottom);
      const available = section.clientHeight - label.offsetHeight - parseFloat(style.marginTop) - padding;
      for (let ratio = 1; paragraph.offsetHeight > available + 1 && ratio > .76;) {
        ratio -= .04;
        paragraph.style.fontSize = `${base * ratio}px`;
      }
    }
  }

  new ResizeObserver(fitFieldNotes).observe(book);
  document.fonts.ready.then(fitFieldNotes);

  function goTo(index, direction, leaf = 0) {
    const next = Math.max(0, Math.min(spreads.length - 1, index));
    if (shell.dataset.turning === "true") return;
    const nextLeaf = Math.max(0, Math.min(leaves(spreads[next]).length - 1, leaf));
    if (next === currentSpread || narrowReader.matches) {
      if (next === currentSpread && nextLeaf === activeLeaf) return;
      currentSpread = next;
      activeLeaf = nextLeaf;
      render();
      if (narrowReader.matches) window.scrollTo(0, 0);
      return;
    }
    const dir = direction || (next > currentSpread ? "next" : "prev");
    const turningPage = captureTurningPage(spreads[currentSpread], dir === "next" ? "right" : "left");
    turningPage.classList.add(dir === "next" ? "to-left" : "to-right");
    flipLayer.replaceChildren(turningPage);
    shell.dataset.turning = "true";
    currentSpread = next;
    activeLeaf = nextLeaf;
    render();
    requestAnimationFrame(() => requestAnimationFrame(() => turningPage.classList.add("is-turning")));
    window.setTimeout(() => {
      flipLayer.replaceChildren();
      shell.dataset.turning = "false";
    }, 720);
  }

  function stepPage(offset) {
    const direction = offset > 0 ? "next" : "prev";
    if (!narrowReader.matches) {
      goTo(currentSpread + offset, direction);
      return;
    }
    const nextLeaf = activeLeaf + offset;
    if (nextLeaf >= 0 && nextLeaf < leaves(spreads[currentSpread]).length) {
      goTo(currentSpread, direction, nextLeaf);
      return;
    }
    const nextSpread = spreads[currentSpread + offset];
    if (nextSpread) goTo(currentSpread + offset, direction, offset < 0 ? leaves(nextSpread).length - 1 : 0);
  }

  function captureTurningPage(spread, side) {
    const turning = document.createElement("div");
    turning.className = `turning-page ${side}`;
    if (spread.kind === "dynamic") {
      const pageToTurn = spread.element.querySelector(`.guide-page.${side}`);
      if (pageToTurn) turning.append(pageToTurn.cloneNode(true));
    } else if (spread.kind === "single") {
      turning.classList.add("single-leaf-turn");
      turning.append(spread.element.querySelector(".guide-page").cloneNode(true));
    } else if (spread.kind === "cover") {
      turning.classList.add("cover-leaf");
      turning.append(spread.element.querySelector("img").cloneNode(true));
    } else {
      const fullSpread = spread.element.cloneNode(true);
      fullSpread.classList.add("flip-full-spread");
      turning.append(fullSpread);
    }
    return turning;
  }

  async function fetchTaxon(query) {
    const response = await fetch(`https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(query)}&rank=species&is_active=true&per_page=6`);
    if (!response.ok) throw new Error("Taxón no disponible");
    const payload = await response.json();
    const normalized = query.toLowerCase();
    return payload.results.find(item => item.name?.toLowerCase() === normalized) || payload.results[0];
  }

  async function hydrateSpread(element) {
    const cards = [...element.querySelectorAll(".species-card[data-query]")];
    const hero = element.querySelector(".category-hero[data-query]");
    if (!cards.length && !hero) return;
    loadingBanner.hidden = false;
    await Promise.allSettled(cards.map(hydrateCard));
    if (hero) await hydrateHero(hero);
    loadingBanner.hidden = true;
  }

  async function hydrateCard(card) {
    if (card.dataset.hydrated) return;
    try {
      const taxon = await fetchTaxon(card.dataset.query);
      if (!taxon) return;
      card.dataset.hydrated = "true";
      card.dataset.taxonId = taxon.id;
      card.dataset.taxonUrl = `https://www.inaturalist.org/taxa/${taxon.id}`;
      const photo = taxon.default_photo;
      if (photo?.medium_url && !card.querySelector(".photo-full")) {
        const image = card.querySelector(".species-photo");
        image.src = photo.medium_url.replace("square", "medium");
        image.dataset.fullPhoto = image.src.replace(/\/medium\./, "/large.");
        card.querySelector(".photo-zoom").hidden = false;
        card.dataset.photoAttribution = photo.attribution || "iNaturalist";
      }
      if (card.dataset.category !== "reptiles" && card.dataset.category !== "flora") findSound(card, taxon.id);
    } catch (error) {
      card.dataset.hydrated = "error";
    }
  }

  async function hydrateHero(image) {
    if (image.dataset.hydrated) return;
    try {
      const taxon = await fetchTaxon(image.dataset.query);
      if (taxon?.default_photo?.medium_url) image.src = taxon.default_photo.medium_url.replace("square", "large");
      image.dataset.hydrated = "true";
    } catch (error) { image.dataset.hydrated = "error"; }
  }

  async function findSound(card, taxonId) {
    try {
      const response = await fetch(`https://api.inaturalist.org/v1/observations?taxon_id=${taxonId}&sounds=true&quality_grade=research&per_page=20&order_by=votes`);
      if (!response.ok) return;
      const payload = await response.json();
      const sound = payload.results.flatMap(result => result.sounds || []).find(entry => entry.file_url);
      if (!sound) return;
      const localCopy = localSoundCopies[card.dataset.scientific];
      const url = localCopy?.sourceUrl === sound.file_url ? localCopy.sound : sound.file_url;
      setCardSound(card, url, sound.attribution || sound.license_code || "iNaturalist");
      if (book.contains(card)) fitFieldNotes();
    } catch (error) { /* Sin referencia sonora: el botón permanece oculto. */ }
  }

  function setCardSound(card, url, attribution) {
    const audio = card.querySelector("audio");
    const button = card.querySelector(".sound-button");
    const listenLabel = button.innerHTML;
    audio.src = url;
    audio.addEventListener("play", () => {
      button.innerHTML = '<span aria-hidden="true">❚❚</span> PAUSAR';
    });
    audio.addEventListener("pause", () => { button.innerHTML = listenLabel; });
    audio.addEventListener("ended", () => { button.innerHTML = listenLabel; });
    button.title = attribution;
    button.hidden = false;
  }

  const amplifiedAudio = new WeakMap();
  let soundContext;

  function amplifySound(audio) {
    if (!amplifiedAudio.has(audio)) {
      amplifiedAudio.set(audio, connectSoundGain(audio).catch(() => {}));
    }
    return amplifiedAudio.get(audio);
  }

  async function connectSoundGain(audio) {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    soundContext ||= new Context();
    await soundContext.resume();
    const url = new URL(audio.src);
    if (url.origin !== location.origin && url.protocol !== "data:" && url.protocol !== "blob:") {
      // MediaElementSource would suppress cross-origin audio without CORS permission.
      // A readable response can be played safely through the same gain node.
      const response = await fetch(url, { signal: AbortSignal.timeout(3500) });
      if (!response.ok) return;
      audio.src = URL.createObjectURL(await response.blob());
    }
    const source = soundContext.createMediaElementSource(audio);
    const gain = soundContext.createGain();
    gain.gain.value = 3;
    source.connect(gain).connect(soundContext.destination);
  }

  async function toggleSound(card) {
    const audio = card.querySelector("audio");
    const button = card.querySelector(".sound-button");
    if (!audio.src) return;
    if (audio.paused) {
      document.querySelectorAll("audio").forEach(other => { if (other !== audio) other.pause(); });
      try {
        await amplifySound(audio);
        if (!book.contains(card)) return;
        await audio.play();
      } catch {
        button.title = "No se pudo reproducir el sonido";
      }
    } else {
      audio.pause();
    }
  }

  function openDrawer() { drawer.setAttribute("aria-hidden", "false"); scrim.hidden = false; }
  function closeDrawer() { drawer.setAttribute("aria-hidden", "true"); scrim.hidden = true; }

  prevButton.addEventListener("click", () => stepPage(-1));
  nextButton.addEventListener("click", () => stepPage(1));
  narrowReader.addEventListener("change", render);
  document.querySelector("#openIndex").addEventListener("click", openDrawer);
  document.querySelector("#closeIndex").addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);
  photoViewer.addEventListener("click", event => {
    if (event.target === photoViewer) photoViewer.close();
  });
  photoViewer.addEventListener("close", () => {
    photoViewerImage.onerror = null;
    photoViewerImage.removeAttribute("src");
  });
  window.addEventListener("keydown", event => {
    if (photoViewer.open) return;
    if (searchBox.contains(event.target) || event.target instanceof HTMLInputElement) return;
    if (event.key === "ArrowRight") stepPage(1);
    if (event.key === "ArrowLeft") stepPage(-1);
    if (event.key === "Escape") closeDrawer();
  });
  shell.addEventListener("touchstart", event => {
    touchStart = event.touches.length === 1 ? event.changedTouches[0] : null;
  }, { passive: true });
  shell.addEventListener("touchend", event => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.clientX;
    const dy = touch.clientY - touchStart.clientY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > 1.4 * Math.abs(dy)) stepPage(dx < 0 ? 1 : -1);
    touchStart = null;
  }, { passive: true });
  shell.addEventListener("touchcancel", () => { touchStart = null; }, { passive: true });

  buildBook();
})();
