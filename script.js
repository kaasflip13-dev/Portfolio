
const projectData = {

  1: {
    title: "Langzame knikkerbaan",
    description: "Bij dit project heb ik een knikkerbaan ontworpen. Het doel was om ervoor te zorgen dat de knikker zo langzaam mogelijk naar beneden rolt.",
    image: "fotos/knikkerbaan.jpg"
  },

  2: {
    title: "Schoon festival",
    description: "Bij dit project stond een schoon en duurzaam festival centraal. We hebben nagedacht over hoe je een festival beter voor het milieu kunt maken.",
    image: "Grootste-festivals-nederland-1024x682.jpg"
  },

  3: {
    title: "Blauwalgen",
    description: "Voor het Zuiderzeemuseum hebben we gewerkt aan het probleem van blauwalgen. Hierbij hebben we nagedacht over mogelijke oplossingen.",
    image: "fotos/blauwalgen.jpg"
  },

  4: {
    title: "Oplaadbare weg",
    description: "Bij dit project hebben we gewerkt aan het idee van een oplaadbare weg. Het doel is dat elektrische auto's tijdens het rijden kunnen opladen.",
    image: "fotos/oplaadbare-weg.jpg"
  }

};

// PROJECT OPENEN

function showProject(number) {

  const project = projectData[number];

  document.getElementById("modalNumber").textContent =
    "PROJECT 0" + number;

  document.getElementById("modalTitle").textContent =
    project.title;

  document.getElementById("modalDescription").textContent =
    project.description;

  document.getElementById("modalImage").src =
    project.image;

  document.getElementById("projectModal").classList.add("active");

}

// PROJECT SLUITEN

function closeModal() {
  document.getElementById("projectModal").classList.remove("active");
}

// SLUITEN ALS JE BUITEN HET VENSTER KLIKT

function closeOutside(event) {

  if (event.target.id === "projectModal") {
    closeModal();
  }

}

// SLUITEN MET ESCAPE

document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {
    closeModal();
  }

});
