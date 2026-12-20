
const result = document.getElementById("result");
const ideaInput = document.getElementById("ideaInput");

// =============================
// GESTION DES IDÉES
// =============================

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

// =============================
// NAVIGATION
// =============================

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
  document.getElementById("projectLab")?.scrollIntoView({
    behavior: "smooth"
  });
}

function solve() {
  showMessage(
    "Trouver une solution",
    "Décris un problème et réfléchis à plusieurs solutions possibles."
  );
}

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

document.getElementById("discoverBtn")?.addEventListener("click", discover);

// =============================
// ENREGISTRER UNE IDÉE
// =============================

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

// =============================
// GESTION DES PROJETS
// =============================

function getProjects() {
  try {
    return JSON.parse(localStorage.getItem("nexora_projects")) || [];
  } catch {
    return [];
  }
}

function saveProjects(projects) {
  localStorage.setItem("nexora_projects", JSON.stringify(projects));
}

function displayProjects() {
  const list = document.getElementById("projectsList");
  if (!list) return;

  const projects = getProjects();
  list.replaceChildren();

  if (projects.length === 0) {
    list.textContent = "Aucun projet enregistré pour le moment.";
    return;
  }

  projects.forEach((project, index) => {
    const card = document.createElement("div");
    card.className = "card";

    const heading = document.createElement("h3");
    heading.textContent = project.name;

    const description = document.createElement("p");
    description.textContent = project.description;

    const date = document.createElement("small");
    date.textContent = "Créé le " + project.date;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Supprimer ce projet";

    deleteButton.addEventListener("click", () => {
      const updated = getProjects();
      updated.splice(index, 1);
      saveProjects(updated);
      displayProjects();
    });

    card.append(heading, description, date, deleteButton);
    list.appendChild(card);
  });
}

// =============================
// NEXORA PROJECT LAB
// =============================

document.getElementById("generateProject")?.addEventListener("click", () => {
  const nameInput = document.getElementById("projectName");
  const descriptionInput = document.getElementById("projectDescription");
  const output = document.getElementById("projectResult");

  const name = nameInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!name || !description) {
    output.textContent = "Renseigne le nom et la description de ton projet.";
    return;
  }

  const projects = getProjects();

  const project = {
    name,
    description,
    date: new Date().toLocaleDateString("fr-FR")
  };

  projects.push(project);
  saveProjects(projects);

  const card = document.createElement("div");
  card.className = "card";

  const heading = document.createElement("h3");
  heading.textContent = "Projet créé : " + name;

  const descriptionTitle = document.createElement("h4");
  descriptionTitle.textContent = "Description";

  const descriptionText = document.createElement("p");
  descriptionText.textContent = description;

  const stepsTitle = document.createElement("h4");
  stepsTitle.textContent = "Prochaines étapes";

  const steps = document.createElement("ol");

  [
    "Identifier précisément le besoin.",
    "Définir les personnes concernées.",
    "Imaginer une solution adaptée.",
    "Créer une première version.",
    "Tester et améliorer le projet."
  ].forEach(text => {
    const item = document.createElement("li");
    item.textContent = text;
    steps.appendChild(item);
  });

  card.append(
    heading,
    descriptionTitle,
    descriptionText,
    stepsTitle,
    steps
  );

  output.replaceChildren(card);

  nameInput.value = "";
  descriptionInput.value = "";

  displayProjects();
});

// =============================
// MENU
// =============================

document.getElementById("menuBtn")?.addEventListener("click", () => {
  document.querySelector("header")?.classList.toggle("menu-open");
});

// =============================
// INITIALISATION
// =============================

displayIdeas();
displayProjects();

window.addEventListener("load", () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.log("Service Worker :", error);
    });
  }
});

console.log("NEXORA est initialisé.");
