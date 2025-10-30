// ==========================
// 🔹 DATOS DE LAS PARTÍCULAS
// ==========================
const particles = [
  { name: "Up", type: "Quark", charge: "+2/3", mass: "2.2 MeV", spin: "1/2", description: "El quark up es el más ligero de los quarks cargados positivamente. Forma parte de protones y neutrones, y es esencial para la materia estable." },
  { name: "Down", type: "Quark", charge: "-1/3", mass: "4.7 MeV", spin: "1/2", description: "El quark down, junto al quark up, forma los protones y neutrones. Es fundamental en la estructura del núcleo atómico." },
  { name: "Charm", type: "Quark", charge: "+2/3", mass: "1.28 GeV", spin: "1/2", description: "Descubierto en 1974, el quark charm confirmó la existencia de una segunda generación de materia." },
  { name: "Strange", type: "Quark", charge: "-1/3", mass: "93.5 MeV", spin: "1/2", description: "El quark strange se asocia con partículas de vida corta. Fue clave en los primeros estudios de la física de partículas." },
  { name: "Top", type: "Quark", charge: "+2/3", mass: "172.56 GeV", spin: "1/2", description: "El quark top es el más pesado de todos. Fue descubierto en 1995 en Fermilab y se desintegra casi instantáneamente." },
  { name: "Bottom", type: "Quark", charge: "-1/3", mass: "4.18 GeV", spin: "1/2", description: "El quark bottom ayudó a confirmar el modelo de seis quarks. Se observó por primera vez en 1977." },
  { name: "Electrón", type: "Leptón", charge: "-1", mass: "0.511 MeV", spin: "1/2", description: "El electrón es la partícula cargada negativamente más conocida. Fue descubierto por J.J. Thomson en 1897." },
  { name: "Muon", type: "Leptón", charge: "-1", mass: "105.7 MeV", spin: "1/2", description: "El muon es similar al electrón, pero mucho más pesado. Fue descubierto en rayos cósmicos en 1936." },
  { name: "Tau", type: "Leptón", charge: "-1", mass: "1.78 GeV", spin: "1/2", description: "El leptón tau es el más masivo de los leptones cargados. Se desintegra rápidamente en otras partículas." },
  { name: "Neutrino e", type: "Leptón", charge: "0", mass: "<1 eV", spin: "1/2", description: "El neutrino electrónico apenas interactúa con la materia. Es producido en reacciones nucleares." },
  { name: "Neutrino μ", type: "Leptón", charge: "0", mass: "<1 eV", spin: "1/2", description: "El neutrino muónico se asocia con los muones y es muy difícil de detectar." },
  { name: "Neutrino τ", type: "Leptón", charge: "0", mass: "<1 eV", spin: "1/2", description: "El neutrino tau fue el último neutrino descubierto (en 2000). Su existencia completó la familia leptónica." },
  { name: "Fotón (γ)", type: "Bosón", charge: "0", mass: "0", spin: "1", description: "El fotón es el portador de la fuerza electromagnética. No tiene masa y viaja siempre a la velocidad de la luz." },
  { name: "Gluón (g)", type: "Bosón", charge: "0", mass: "0", spin: "1", description: "El gluón es el mediador de la interacción fuerte, manteniendo unidos a los quarks dentro de protones y neutrones." },
  { name: "W", type: "Bosón", charge: "±1", mass: "80.4 GeV", spin: "1", description: "El bosón W es responsable de la desintegración beta. Fue descubierto en 1983 en el CERN." },
  { name: "Z", type: "Bosón", charge: "0", mass: "91.2 GeV", spin: "1", description: "El bosón Z, junto con el W, media la interacción débil. Su descubrimiento confirmó la teoría electrodébil." },
  { name: "Higgs (H⁰)", type: "Higgs", charge: "0", mass: "125 GeV", spin: "0", description: "El bosón de Higgs, descubierto en 2012, explica el origen de la masa de las partículas elementales." },
];

const icons = {
  Quark: "🧱",
  "Leptón": "⚡",
  "Bosón": "✨",
  "Higgs": "🌸",
};

const colors = {
  Quark: "bg-purple-500",
  "Leptón": "bg-green-500",
  "Bosón": "bg-red-500",
  "Higgs": "bg-yellow-400",
};

// Crear tarjetas de partículas
const grid = document.getElementById("particle-grid");
particles.forEach(p => {
  const card = document.createElement("div");
  card.className = `${colors[p.type]} rounded-2xl shadow-lg p-4 text-center hover:scale-105 transition-transform cursor-pointer`;
  card.innerHTML = `
    <h2 class="text-xl font-bold mb-2">${icons[p.type]} ${p.name}</h2>
    <p class="text-sm text-gray-200">${p.type}</p>
    <p class="mt-2 text-sm">Carga: ${p.charge}</p>
    <p class="text-sm">Masa: ${p.mass}</p>
    <p class="text-sm">Spin: ${p.spin}</p>
  `;
  card.addEventListener("click", () => showModal(`${icons[p.type]} ${p.name}`, `${p.type}`, `Carga: ${p.charge} | Masa: ${p.mass} | Spin: ${p.spin}`, p.description));
  grid.appendChild(card);
});

// ==========================
// 🔹 DATOS DE EXPERIMENTOS
// ==========================
const experiments = [
  { name: "CERN - LHC", year: "2012", confirmed: "Bosón de Higgs", icon: "🌸", description: "El Gran Colisionador de Hadrones confirmó la existencia del bosón de Higgs, completando el Modelo Estándar." },
  { name: "SLAC (Stanford)", year: "1968", confirmed: "Quarks", icon: "🧱", description: "Los experimentos de dispersión profunda revelaron la estructura interna de protones y neutrones, evidenciando los quarks." },
  { name: "Super-Kamiokande (Japón)", year: "1998", confirmed: "Neutrinos oscilantes", icon: "⚡", description: "Detectó oscilaciones de neutrinos, demostrando que tienen masa." },
  { name: "Fermilab (EE.UU.)", year: "1995", confirmed: "Quark Top", icon: "🔝", description: "El Tevatrón descubrió el quark top, el más pesado de los seis quarks." },
  { name: "CERN - UA1 y UA2", year: "1983", confirmed: "Bosones W y Z", icon: "✨", description: "Estos experimentos observaron los bosones W y Z, confirmando la teoría electrodébil." },
  { name: "Brookhaven (EE.UU.)", year: "1962", confirmed: "Neutrino muónico", icon: "⚡", description: "Identificó el neutrino muónico como distinto del electrónico." },
];

// Renderizar experimentos
const expGrid = document.getElementById("experiment-grid");
experiments.forEach(e => {
  const card = document.createElement("div");
  card.className = "bg-gray-800 text-white rounded-2xl shadow-lg p-6 hover:scale-105 transition-transform cursor-pointer";
  card.innerHTML = `
    <h3 class="text-2xl font-bold mb-2">${e.icon} ${e.name}</h3>
    <p class="text-sm text-gray-400 mb-2">Año: ${e.year}</p>
    <p class="text-sm mb-1"><strong>Confirmó:</strong> ${e.confirmed}</p>
  `;
  card.addEventListener("click", () => showModal(`${e.icon} ${e.name}`, `Año: ${e.year}`, `Confirmó: ${e.confirmed}`, e.description));
  expGrid.appendChild(card);
});

// ==========================
// 🔹 MODAL REUTILIZABLE
// ==========================
const modal = document.createElement("div");
modal.id = "modal";
modal.className = "hidden fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity";
modal.innerHTML = `
  <div id="modal-box" class="bg-gray-800 text-white p-6 rounded-2xl max-w-lg mx-4 shadow-lg transform scale-90 opacity-0 transition-all duration-300">
    <h2 id="modal-title" class="text-2xl font-bold mb-2"></h2>
    <p id="modal-subtitle" class="text-sm text-gray-300 mb-2"></p>
    <p id="modal-details" class="text-sm mb-2"></p>
    <p id="modal-description" class="text-base mb-4"></p>
    <button id="close-modal" class="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition">Cerrar</button>
  </div>
`;
document.body.appendChild(modal);

const modalBox = document.getElementById("modal-box");
const closeBtn = document.getElementById("close-modal");
closeBtn.addEventListener("click", hideModal);
modal.addEventListener("click", e => { if (e.target === modal) hideModal(); });

function showModal(title, subtitle, details, description) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-subtitle").textContent = subtitle;
  document.getElementById("modal-details").textContent = details;
  document.getElementById("modal-description").textContent = description;
  modal.classList.remove("hidden");
  setTimeout(() => modalBox.classList.replace("opacity-0", "opacity-100"));
  setTimeout(() => modalBox.classList.replace("scale-90", "scale-100"));
}

function hideModal() {
  modalBox.classList.replace("scale-100", "scale-90");
  modalBox.classList.replace("opacity-100", "opacity-0");
  setTimeout(() => modal.classList.add("hidden"), 200);
}

