const lluvia = document.querySelector(".lluvia");

function crearElemento() {
  const el = document.createElement("div");
  el.classList.add("elemento");
  el.textContent = Math.random() > 0.5 ? "🍁" : "❤️";
  el.style.left = Math.random() * 100 + "vw";
  el.style.fontSize = (Math.random() * 30 + 20) + "px";
  const duracion = Math.random() * 3 + 3;
  el.style.animationDuration = duracion + "s";
  lluvia.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, duracion * 1000);
}
setInterval(crearElemento, 400);

function verificar() {
  const valor = document.getElementById("fecha").value;

  if (valor === "04") {
    // redirige a otra página
    window.location.href = "archivos/index1.html";
  } else {
    alert("Dia incorrecto 😔");
  }
}