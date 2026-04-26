function mostrarImagem() {
  const img = document.getElementById("minhaImagem");
  img.style.display = "block";
}

function toggleImagem() {
  const img = document.getElementById("minhaImagem");

  if (img.style.display === "none") {
    img.style.display = "block";
  } else {
    img.style.display = "none";
  }
}
function tocarMusica() {
    document.getElementById("player").play();
}
