const tiles = document.querySelectorAll(".tile");
const lightbox = document.getElementById("lightbox");
const bigTile = document.getElementById("bigTile");
const closeButton = document.getElementById("closeButton");

// Open the lightbox and copy the clicked tile's name and background colour.
function openLightbox(tile) {
  bigTile.textContent = tile.textContent;
  bigTile.style.background = tile.style.background;
  lightbox.classList.remove("hidden");
}

// Close the lightbox by adding the hidden class again.
function closeLightbox() {
  lightbox.classList.add("hidden");
}

// Loop through all six tiles and add a click event to each one.
tiles.forEach(function (tile) {
  tile.addEventListener("click", function () {
    openLightbox(tile);
  });
});

// Close when the user clicks the × symbol.
closeButton.addEventListener("click", closeLightbox);

// Close when the user clicks the dark background, not the large tile.
lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// Close the lightbox when the Escape key is pressed.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !lightbox.classList.contains("hidden")) {
    closeLightbox();
  }
});
