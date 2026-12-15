
// ===================================
// IVAN - O&O PORTFOLIO
// PROJECT GEGEVENS
// ===================================

const projectData = {

  1: {
    title: "Langzame knikkerbaan",
    description: "Bij dit project heb ik een knikkerbaan ontworpen. Het doel was om ervoor te zorgen dat de knikker zo langzaam mogelijk naar beneden rolt.",
    image: "fotos/knikkerbaan.jpg"
  },

  2: {
    title: "Schoon festival",
    description: "Bij dit project stond een schoon en duurzaam festival centraal. We hebben nagedacht over hoe je een festival beter voor het milieu kunt maken.",
    image: "fotos/Grootste-festivals-nederland-1024x682.jpg"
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


// ===================================
// PROJECT OPENEN
// ===================================

function showProject(number) {

  const project = projectData[number];

  if (!project) {
    return;
  }

  const modal = document.getElementById("projectModal");
  const modalNumber = document.getElementById("modalNumber");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalImage = document.getElementById("modalImage");

  // Projectinformatie instellen

  modalNumber.textContent = "PROJECT 0" + number;

  modalTitle.textContent = project.title;

  modalDescription.textContent = project.description;

  // Oude afbeelding resetten

  modalImage.style.display = "block";
  modalImage.src = project.image;
  modalImage.alt = "Foto van " + project.title;

  // Venster openen

  modal.classList.add("active");

  // Achtergrond scroll blokkeren

  document.body.style.overflow = "hidden";

}


// ===================================
// FOTO NIET GEVONDEN
// ===================================

document.getElementById("modalImage").addEventListener("error", function() {

  this.style.display = "none";

  console.log("Projectfoto niet gevonden: " + this.src);

});


// ===================================
// PROJECT SLUITEN
// ===================================

function closeModal() {

  const modal = document.getElementById("projectModal");

  modal.classList.remove("active");

  document.body.style.overflow = "";

}


// ===================================
// SLUITEN ALS JE BUITEN KLIKT
// ===================================

function closeOutside(event) {

  if (event.target.id === "projectModal") {
    closeModal();
  }

}


// ===================================
// SLUITEN MET ESCAPE
// ===================================

document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {
    closeModal();
  }

});
