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

  const icons = {
    amphibians: `<svg viewBox="0 0 64 64"><path fill="currentColor" d="M13 34c-5-8 3-17 12-15 3-8 12-8 15 0 9-2 17 7 12 15 7 5 5 14-4 14H17c-9 0-11-9-4-14Zm8-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm22 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM22 39h20c-4-7-16-7-20 0Z"/></svg>`,
    reptiles: `<svg viewBox="0 0 64 64"><path fill="currentColor" d="M8 37c9-1 15-7 23-12 9-6 18-7 25-3-6 2-8 6-5 10-4 2-9 3-15 3l7 8-4 3-9-10-7 3-2 10-5-1 1-10-9 4v-5Z"/></svg>`,
    mammals: `<svg viewBox="0 0 64 64"><path fill="currentColor" d="M13 24 9 9l13 8c7-4 13-4 20 0l13-8-4 15c8 11 3 27-11 31H24C10 51 5 35 13 24Zm13 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-10 9h8l-4 5-4-5Z"/></svg>`,
    birds: `<svg viewBox="0 0 64 64"><path fill="currentColor" d="M6 42c13-1 15-14 28-21 10-5 18-1 24 3l-13 4c-2 14-12 22-27 21L9 56l-3-3 8-7-8-4Zm34-18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg>`,
    flora: `<svg viewBox="0 0 64 64"><path fill="currentColor" d="M30 56V33C16 31 10 19 13 7c11 0 19 6 21 15C38 10 48 5 58 8c1 15-8 25-23 26v22h-5Zm0-28C27 19 22 14 16 12c1 8 6 14 14 16Zm7 1c9-2 14-8 16-16-7 2-13 7-16 16Z"/></svg>`
  };

  const spreads = [];
  let currentSpread = 0;
  let pageNumber = 1;
  let touchStartX = null;

  function addCover() {
    const element = document.createElement("article");
    element.className = "approved-cover";
    element.innerHTML = '<img src="assets/paginas/01_portada.png" alt="Portada de la guía de campo">';
    spreads.push({ title: "Portada", slug: "portada", kind: "cover", element });
  }

  // Source rectangles use pixels in the original artwork, independently for each leaf.
  function addIllustratedSpread(title, slug, src, dimensions, leaves) {
    const element = document.createElement("article");
    element.className = "dynamic-spread illustrated-spread";
    leaves.forEach(([label, x, y, width, height, unnumbered], index) => {
      const leaf = page(index === 0 ? "left" : "right", null, unnumbered);
      leaf.classList.add("illustrated-leaf");
      if (unnumbered) leaf.classList.add("back-cover");
      const image = document.createElement("img");
      image.src = src;
      image.alt = label;
      image.className = "leaf-art";
      image.style.setProperty("--source-width", `${dimensions[0] / width * 100}%`);
      image.style.setProperty("--source-height", `${dimensions[1] / height * 100}%`);
      image.style.setProperty("--source-left", `${-x / width * 100}%`);
      image.style.setProperty("--source-top", `${-y / height * 100}%`);
      leaf.querySelector(".page-content").append(image);
      element.append(leaf);
    });
    spreads.push({ title, slug, kind: "dynamic", element });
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
    "cc-by-sa": ["CC BY-SA", "https://creativecommons.org/licenses/by-sa/4.0/"]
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
    const conservation = window.CONSERVATION_STATUS?.[item.scientific] || birdMedia[item.scientific]?.conservation ||
      { status: "NE", authority: "Sin evaluación global recuperada" };
    const conservationMark = card.querySelector(".conservation-mark");
    conservationMark.textContent = conservation.status || "NE";
    conservationMark.classList.add(`status-${(conservation.status || "NE").toLowerCase()}`);
    conservationMark.title = `${conservation.status || "NE"} · ${conservation.authority || "IUCN"}`;
    card.dataset.conservationUrl = conservation.url || "";
    card.querySelector(".species-description").textContent = compactDescription(item);
    card.querySelector(".habitat").textContent = compactHabitat(item);
    const photo = card.querySelector(".species-photo");
    photo.alt = item.common;
    photo.src = placeholderSvg(item.category, item.common);
    const treePhoto = treePhotos[item.scientific];
    const media = amphibianMedia[item.scientific] || reptileMedia[item.scientific] ||
      mammalMedia[item.scientific] || birdMedia[item.scientific];
    const framedPhoto = treePhoto?.tree || media?.photo || framedPhotos[item.scientific];
    if (framedPhoto) {
      photo.src = framedPhoto;
      if (media?.photoAlt) photo.alt = media.photoAlt;
      photo.classList.add("photo-full");
      photo.parentElement.classList.add("photo-with-background");
      photo.parentElement.style.setProperty("--photo-background", `url("${framedPhoto}")`);
    }
    if (treePhoto) {
      photo.alt = `Porte del árbol: ${item.common}`;
      photo.parentElement.classList.add("tree-photo");
      const detail = document.createElement("img");
      detail.className = "tree-photo-detail";
      detail.src = treePhoto.detail;
      detail.alt = treePhoto.detailAlt;
      detail.loading = "lazy";
      photo.parentElement.append(detail);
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
    if (media?.photo && item.category !== "mammals") card.dataset.hydrated = "true";
    return card;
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
    result.querySelector(".page-content").innerHTML = `<div class="category-photo"><img class="category-hero" data-query="${firstItem.taxonQuery}" src="${placeholderSvg(categoryKey, category.label)}" alt="${category.label}"></div><div class="category-ribbon">${icons[categoryKey]}<strong>${category.label}</strong></div><div class="category-circles" aria-hidden="true"><i></i><i></i><i></i></div>`;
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
      ["Cómo usar esta guía", 8, 91, 838, 791], ["Contenido", 927, 91, 839, 791]
    ]);
    addIllustratedSpread("Introducción y ubicación", "introduccion", "assets/paginas/03_introduccion_ubicacion.png", openingSize, [
      ["Introducción", 8, 89, 838, 793], ["Dónde estamos", 927, 89, 839, 793]
    ]);
    addIllustratedSpread("Mapa y rutas ilustrativas", "mapa", "assets/paginas/04_mapa_rutas.png", openingSize, [
      ["Recorrer el parque", 14, 12, 831, 860], ["Mapa ilustrativo", 929, 12, 828, 860]
    ]);
    addIllustratedSpread("Ambientes y cuándo observar", "ambientes", "assets/paginas/05_ambientes_observar.png", openingSize, [
      ["Ambientes del parque", 12, 12, 833, 861], ["Cuándo observar", 929, 12, 830, 861]
    ]);
    buildCategorySpreads();
    const closingArt = "assets/paginas/99_registro_fuentes_contratapa.png";
    const closingSize = [1086, 1448];
    addIllustratedSpread("Registro de campo", "registro", closingArt, closingSize, [
      ["Mi registro de campo", 22, 134, 496, 616], ["Lista de avistamientos", 570, 134, 494, 616]
    ]);
    addIllustratedSpread("Fuentes y contratapa", "creditos", closingArt, closingSize, [
      ["Fuentes y créditos", 22, 792, 496, 628], ["Contratapa", 570, 792, 494, 628, true]
    ]);
    const illustratedIndex = spreads.find(spread => spread.slug === "como-usar").element.querySelector(".right");
    config.categoryOrder.forEach((key, row) => {
      const target = spreads.findIndex(spread => spread.slug === key);
      const folio = spreads[target].element.querySelector(".category-opener-page .page-number").textContent;
      const link = document.createElement("button");
      link.type = "button";
      link.className = "illustrated-index-folio";
      link.style.setProperty("--row", row);
      link.textContent = `PÁG. ${folio}`;
      link.setAttribute("aria-label", `Ir a ${config.categories[key].label}, página ${folio}`);
      link.addEventListener("click", () => goTo(target));
      illustratedIndex.append(link);
    });
    spiral.replaceChildren(...Array.from({ length: 16 }, () => document.createElement("i")));
    buildIndex();
    buildBirdSearch();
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
      const folio = (spread.element.querySelector(".category-opener-page .page-number") ||
        spread.element.querySelector(".page-number"))?.textContent || "";
      button.innerHTML = `<span>${spread.title}</span><b>${folio}</b>`;
      button.addEventListener("click", () => { closeDrawer(); goTo(index); });
      nav.append(button);
    });
  }

  function buildBirdSearch() {
    const input = document.querySelector("#birdSearch");
    const results = document.querySelector("#birdSearchResults");
    const normalize = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const pages = new Map();
    spreads.forEach(({ element }, index) => {
      for (const card of element.querySelectorAll('.species-card[data-category="birds"]')) {
        pages.set(card.dataset.scientific, { index, folio: card.closest(".guide-page").querySelector(".page-number").textContent });
      }
    });
    const birds = species.filter(item => item.category === "birds").map(item => ({
      ...item,
      searchText: normalize(`${item.common} ${item.scientific}`),
      ...pages.get(item.scientific)
    }));
    input.addEventListener("input", () => {
      results.replaceChildren();
      const query = normalize(input.value.trim());
      if (!query) return;
      const matches = birds.filter(item => query.split(/\s+/).every(word => item.searchText.includes(word)));
      if (!matches.length) {
        results.textContent = "Sin coincidencias.";
        return;
      }
      for (const item of matches) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = `${item.common} · pág. ${item.folio}`;
        button.addEventListener("click", () => { closeDrawer(); goTo(item.index); });
        results.append(button);
      }
    });
  }

  function render() {
    const spread = spreads[currentSpread];
    book.replaceChildren(spread.element);
    shell.dataset.kind = spread.kind;
    spiral.hidden = spread.kind === "cover";
    spreadTitle.textContent = spread.title;
    counter.textContent = `${currentSpread + 1} / ${spreads.length}`;
    prevButton.disabled = currentSpread === 0;
    nextButton.disabled = currentSpread === spreads.length - 1;
    hydrateSpread(spread.element);
    fitFieldNotes();
  }

  function fitFieldNotes() {
    for (const paragraph of book.querySelectorAll(".species-copy section p")) {
      paragraph.style.removeProperty("font-size");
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

  function goTo(index, direction) {
    const next = Math.max(0, Math.min(spreads.length - 1, index));
    if (next === currentSpread || shell.dataset.turning === "true") return;
    const dir = direction || (next > currentSpread ? "next" : "prev");
    const turningPage = captureTurningPage(spreads[currentSpread], dir === "next" ? "right" : "left");
    turningPage.classList.add(dir === "next" ? "to-left" : "to-right");
    flipLayer.replaceChildren(turningPage);
    shell.dataset.turning = "true";
    currentSpread = next;
    render();
    requestAnimationFrame(() => requestAnimationFrame(() => turningPage.classList.add("is-turning")));
    window.setTimeout(() => {
      flipLayer.replaceChildren();
      shell.dataset.turning = "false";
    }, 720);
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
        card.querySelector(".species-photo").src = photo.medium_url.replace("square", "medium");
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

  prevButton.addEventListener("click", () => goTo(currentSpread - 1, "prev"));
  nextButton.addEventListener("click", () => goTo(currentSpread + 1, "next"));
  document.querySelector("#openIndex").addEventListener("click", openDrawer);
  document.querySelector("#closeIndex").addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);
  window.addEventListener("keydown", event => {
    if (event.target instanceof HTMLInputElement && event.key !== "Escape") return;
    if (event.key === "ArrowRight") goTo(currentSpread + 1, "next");
    if (event.key === "ArrowLeft") goTo(currentSpread - 1, "prev");
    if (event.key === "Escape") closeDrawer();
  });
  shell.addEventListener("touchstart", event => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  shell.addEventListener("touchend", event => {
    if (touchStartX === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 55) goTo(currentSpread + (delta < 0 ? 1 : -1), delta < 0 ? "next" : "prev");
    touchStartX = null;
  }, { passive: true });

  buildBook();
})();
