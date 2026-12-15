
// ===================================
// IVAN - O&O PORTFOLIO
// ===================================

const projectData = {

  1: {
    title: "Langzame knikkerbaan",
    description: "Bij dit project heb ik een knikkerbaan ontworpen. Het doel was om ervoor te zorgen dat de knikker zo langzaam mogelijk naar beneden rolt.",
    image: "fotos/Screenshot%202026-12-04%2011.52.53.png"
  },

  2: {
    title: "Schoon festival",
    description: "Bij dit project stond een schoon en duurzaam festival centraal. We hebben nagedacht over hoe je een festival beter voor het milieu kunt maken.",
    image: "fotos/Grootste-festivals-nederland-1024x682.jpg"
  },

  3: {
    title: "Blauwalgen",
    description: "Voor het Zuiderzeemuseum hebben we gewerkt aan het probleem van blauwalgen. Hierbij hebben we nagedacht over mogelijke oplossingen.",
    image: "fotos/images.jpg"
  },

  4: {
    title: "Oplaadbare weg",
    description: "Bij dit project hebben we gewerkt aan het idee van een oplaadbare weg. Het doel is dat elektrische auto's tijdens het rijden kunnen opladen.",
    image: ""
  }

};


// ===================================
// PROJECT OPENEN
// ===================================

function showProject(number) {

  const project = projectData[number];

  if (!project) return;

  const modal = document.getElementById("projectModal");
  const modalImage = document.getElementById("modalImage");

  document.getElementById("modalNumber").textContent =
    "PROJECT 0" + number;

  document.getElementById("modalTitle").textContent =
    project.title;

  document.getElementById("modalDescription").textContent =
    project.description;

  // FOTO INSTELLEN

  modalImage.onerror = function() {
    this.style.display = "none";
  };

  if (project.image) {
    modalImage.style.display = "block";
    modalImage.src = project.image;
  } else {
    modalImage.removeAttribute("src");
    modalImage.style.display = "none";
  }

  // VENSTER OPENEN

  modal.classList.add("active");

  document.body.style.overflow = "hidden";

}


// ===================================
// PROJECT SLUITEN
// ===================================

function closeModal() {

  document.getElementById("projectModal")
    .classList.remove("active");

  document.body.style.overflow = "";

}


// ===================================
// BUITEN HET VENSTER KLIKKEN
// ===================================

function closeOutside(event) {

  if (event.target.id === "projectModal") {
    closeModal();
  }

}


// ===================================
// ESCAPE TOETS
// ===================================

document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {
    closeModal();
  }

});
