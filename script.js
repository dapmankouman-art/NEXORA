
const result = document.getElementById("result");
const ideaInput = document.getElementById("ideaInput");

// Navigation des différentes fonctions
function showMessage(title, message) {
  result.innerHTML = `
    <div class="card">
      <h3>${title}</h3>
      <p>${message}</p>
    </div>
  `;

  document.querySelector(".workspace")
    .scrollIntoView({ behavior: "smooth" });
}

// Découverte
function discover() {
  showMessage(
    "Découverte NEXORA",
    "Explore les problèmes autour de toi. Chaque problème peut devenir une opportunité."
  );
}

// Invention
function invent() {
  showMessage(
    "Laboratoire d'invention",
    "Identifie un problème, imagine une solution originale et réfléchis à la manière de la réaliser."
  );
}

// Création de projet
function createProject() {
  showMessage(
    "Création de projet",
    "Commence par décrire ton idée dans le laboratoire d'idées."
  );
}

// Résolution
function solve() {
  showMessage(
    "Centre de solutions",
    "Décris un problème précis. NEXORA t'aidera à organiser les pistes de solutions."
  );
}

// Boutons des cartes
document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;

    if (action === "discover") discover();
    if (action === "invent") invent();
    if (action === "project") createProject();
    if (action === "solve") solve();
  });
});

// Bouton principal
document.getElementById("discoverBtn")
  .addEventListener("click", discover);

// Enregistrement des idées
document.getElementById("saveIdea")
  .addEventListener("click", () => {

    const idea = ideaInput.value.trim();

    if (!idea) {
      showMessage(
        "Attention",
        "Écris d'abord ton idée avant de l'enregistrer."
      );
      return;
    }

    let ideas = JSON.parse(
      localStorage.getItem("nexora_ideas") || "[]"
    );

    ideas.push({
      content: idea,
      date: new Date().toLocaleString("fr-FR")
    });

    localStorage.setItem(
      "nexora_ideas",
      JSON.stringify(ideas)
    );

    ideaInput.value = "";

    showMessage(
      "Idée enregistrée !",
      "Ton idée a été sauvegardée sur cet appareil. Tu peux continuer à développer ton projet."
    );
  });

// Menu
document.getElementById("menuBtn")
  .addEventListener("click", () => {
    document.querySelector(".dashboard")
      .scrollIntoView({ behavior: "smooth" });
  });

console.log("NEXORA est initialisé.");
// Activation du mode hors connexion
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => console.log("NEXORA hors connexion activé"))
      .catch(error => console.error("Erreur PWA :", error));
  });
}
