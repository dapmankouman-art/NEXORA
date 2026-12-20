
const result = document.getElementById("result");
const ideaInput = document.getElementById("ideaInput");

function getIdeas() {
  try {
    return JSON.parse(localStorage.getItem("nexora_ideas")) || [];
  } catch {
    return [];
  }
}

function showMessage(title, message) {
  if (!result) return;

  const card = document.createElement("div");
  card.className = "card";

  const heading = document.createElement("h3");
  heading.textContent = title;

  const paragraph = document.createElement("p");
  paragraph.textContent = message;

  card.append(heading, paragraph);
  result.replaceChildren(card);
}

function displayIdeas() {
  const list = document.getElementById("ideasList");
  if (!list) return;

  const ideas = getIdeas();
  list.replaceChildren();

  if (ideas.length === 0) {
    list.textContent = "Aucune idée enregistrée pour le moment.";
    return;
  }

  ideas.forEach((idea, index) => {
    const card = document.createElement("div");
    card.className = "card";

    const content = document.createElement("p");
    content.textContent = idea.content;

    const date = document.createElement("small");
    date.textContent = idea.date;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Supprimer";

    deleteButton.addEventListener("click", () => {
      const updated = getIdeas();
      updated.splice(index, 1);
      localStorage.setItem("nexora_ideas", JSON.stringify(updated));
      displayIdeas();
    });

    card.append(content, date, deleteButton);
    list.appendChild(card);
  });
}

function discover() {
  showMessage(
    "Découvrir les opportunités",
    "Explore les besoins autour de toi et recherche des idées utiles."
  );
}

function invent() {
  showMessage(
    "Inventer une idée",
    "Observe un problème et imagine une solution nouvelle."
  );
}

function createProject() {
  showMessage(
    "Créer un projet",
    "Utilise NEXORA PROJECT LAB pour construire ton projet."
  );
}

function solve() {
  showMessage(
    "Trouver une solution",
    "Décris un problème et réfléchis à plusieurs solutions possibles."
  );
}

// Navigation des cartes
document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => {
    const actions = {
      discover,
      invent,
      project: createProject,
      solve
    };

    actions[button.dataset.action]?.();
  });
});

// Bouton principal
document.getElementById("discoverBtn")?.addEventListener("click", discover);

// Enregistrer une idée
document.getElementById("saveIdea")?.addEventListener("click", () => {
  const content = ideaInput?.value.trim();

  if (!content) {
    showMessage("Attention", "Écris d'abord ton idée.");
    return;
  }

  const ideas = getIdeas();
  ideas.push({
    content,
    date: new Date().toLocaleDateString("fr-FR")
  });

  localStorage.setItem("nexora_ideas", JSON.stringify(ideas));
  ideaInput.value = "";

  displayIdeas();
  showMessage("Idée enregistrée", "Ton idée a été sauvegardée.");
});

// NEXORA PROJECT LAB
document.getElementById("generateProject")?.addEventListener("click", () => {
  const name = document.getElementById("projectName").value.trim();
  const description = document.getElementById("projectDescription").value.trim();
  const output = document.getElementById("projectResult");

  if (!name || !description) {
    output.textContent = "Renseigne le nom et la description de ton projet.";
    return;
  }

  const project = document.createElement("div");
  project.className = "card";

  const heading = document.createElement("h3");
  heading.textContent = "Fiche de projet : " + name;

  const problemTitle = document.createElement("h4");
  problemTitle.textContent = "Description du projet";

  const problem = document.createElement("p");
  problem.textContent = description;

  const audienceTitle = document.createElement("h4");
  audienceTitle.textContent = "Public concerné";

  const audience = document.createElement("p");
  audience.textContent =
    "À définir : identifie les personnes qui rencontrent ce problème.";

  const solutionTitle = document.createElement("h4");
  solutionTitle.textContent = "Solution envisagée";

  const solution = document.createElement("p");
  solution.textContent =
    "Décris comment ton projet pourrait répondre au problème présenté.";

  const stepsTitle = document.createElement("h4");
  stepsTitle.textContent = "Prochaines étapes";

  const steps = document.createElement("ol");

  [
    "Identifier précisément le besoin.",
    "Définir les personnes concernées.",
    "Imaginer une première solution simple.",
    "Créer une première version du projet.",
    "La tester et l'améliorer."
  ].forEach(text => {
    const item = document.createElement("li");
    item.textContent = text;
    steps.appendChild(item);
  });

  project.append(
    heading,
    problemTitle,
    problem,
    audienceTitle,
    audience,
    solutionTitle,
    solution,
    stepsTitle,
    steps
  );

  output.replaceChildren(project);
});

// Menu
document.getElementById("menuBtn")?.addEventListener("click", () => {
  document.querySelector("header")?.classList.toggle("menu-open");
});

// Affichage initial
displayIdeas();

// Mode hors connexion
window.addEventListener("load", () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.log("Service Worker :", error);
    });
  }
});

console.log("NEXORA est initialisé.");
