
const result = document.getElementById("result");
const ideaInput = document.getElementById("ideaInput");
const ideasList = document.getElementById("ideasList");

// Récupération des idées sauvegardées
function getIdeas() {
  try {
    return JSON.parse(
      localStorage.getItem("nexora_ideas") || "[]"
    );
  } catch {
    return [];
  }
}

// Affichage des messages
function showMessage(title, message) {
  result.textContent = "";

  const card = document.createElement("div");
  card.className = "card";

  const heading = document.createElement("h3");
  heading.textContent = title;

  const paragraph = document.createElement("p");
  paragraph.textContent = message;

  card.append(heading, paragraph);
  result.appendChild(card);

  document.querySelector(".workspace")
    .scrollIntoView({ behavior: "smooth" });
}

// Affichage de l'historique
function displayIdeas() {
  const ideas = getIdeas();

  ideasList.textContent = "";

  if (ideas.length === 0) {
    ideasList.textContent =
      "Aucune idée enregistrée pour le moment.";
    return;
  }

  ideas.forEach((idea, index) => {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = "Idée " + (index + 1);

    const content = document.createElement("p");
    content.textContent = idea.content;

    const date = document.createElement("small");
    date.textContent = idea.date || "";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Supprimer";
    deleteButton.addEventListener("click", () => {
      const updated = getIdeas();
      updated.splice(index, 1);

      localStorage.setItem(
        "nexora_ideas",
        JSON.stringify(updated)
      );

      displayIdeas();
    });

    card.append(title, content, date, deleteButton);
    ideasList.appendChild(card);
  });
}

// Découverte
function discover() {
  showMessage(
    "Découverte NEXORA",
    "Explore les besoins autour de toi pour identifier de nouvelles opportunités."
  );
}

// Invention
function invent() {
  showMessage(
    "Laboratoire d'invention",
    "Identifie un problème et imagine une solution originale."
  );
}

// Projet
function createProject() {
  showMessage(
    "Création de projet",
    "Décris ton idée dans le laboratoire pour commencer à la développer."
  );
}

// Résolution
function solve() {
  showMessage(
    "Centre de solutions",
    "Décris ton problème pour organiser des pistes de solutions."
  );
}

// Connexion des boutons
document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;

    if (action === "discover") discover();
    if (action === "invent") invent();
    if (action === "project") createProject();
    if (action === "solve") solve();
  });
});

document.getElementById("discoverBtn")
  .addEventListener("click", discover);

// Enregistrement des idées
document.getElementById("saveIdea")
  .addEventListener("click", () => {
    const idea = ideaInput.value.trim();

    if (!idea) {
      showMessage(
        "Attention",
        "Écris une idée avant de l'enregistrer."
      );
      return;
    }

    const ideas = getIdeas();

    ideas.push({
      content: idea,
      date: new Date().toLocaleString("fr-FR")
    });

    localStorage.setItem(
      "nexora_ideas",
      JSON.stringify(ideas)
    );

    ideaInput.value = "";

    displayIdeas();

    showMessage(
      "Idée enregistrée !",
      "Ton idée est maintenant disponible dans ton historique."
    );
  });

// Menu
document.getElementById("menuBtn")
  .addEventListener("click", () => {
    document.querySelector(".dashboard")
      .scrollIntoView({ behavior: "smooth" });
  });

// Chargement initial
displayIdeas();

// Service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.error("Erreur PWA :", error));
  });
}

console.log("NEXORA 1.1 initialisé.");
