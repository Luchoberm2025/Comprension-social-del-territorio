let nombre = "";
let puntaje = 0;
let participantes = JSON.parse(localStorage.getItem("participantes")) || [];

const palabras = [
  { clave: "Prevencion Policial", pista: "Acción anticipada para reducir riesgos que afectan la convivencia (como seguridad, tranquilidad, ambiente y salud), adaptada al territorio y sus comunidades." },
  { clave: "Seguridad Publica", pista: "Conjunto de condiciones que protegen los derechos, mantienen el orden social y promueven la convivencia, creando ambientes seguros para el desarrollo y la libertad de las personas." },
  { clave: "Cooperacion Internacional", pista: "La Policía Nacional se relaciona con cuerpos policiales y agencias de otros países para mejorar la gestión comunitaria mediante cooperación bilateral y multilateral." },
  { clave: "Organizacion Politica", pista: "Durante la gestión comunitaria, se debe reconocer si en la zona hay presencia de grupos étnicos como indígenas, afrocolombianos, raizales, rrom o palenqueros, especialmente en la fase de comprensión del territorio; en el que debe tener en cuenta este elemento." },
  { clave: "Comandante de Estacion", pista: "Vincular al policía comunitario en las diferentes etapas del despliegue del servicio de policía, es responsabilidad de.." },
  { clave: "Comandante Operativo del Servicio de Policia", pista: "Destinar el personal, los vehículos, el equipamiento y los recursos financieros necesarios para el correcto funcionamiento de policía comunitaria." },
  { clave: "Investigador Social", pista: "Capacidad para observar, describir y explicar la realidad social, económica, política y cultural, como herramienta para potenciar el servicio de policía." },
  { clave: "Perfil", pista: "Debe cumplir con esto para un óptimo cumplimiento de las tareas asignadas como policias comunitarios." },
  { clave: "Resolución 01138 de 2025", pista: "Manual de Gestion Comunitaria para la Policia Nacional." },
  { clave: "Gobernanza Territorial", pista: "Liderazgo y responsabilidad de las entidades territoriales en el diseño, implementación, seguimiento y evaluación de los planes, programas, proyectos y estrategias que busquen el mejoramiento de la convivencia y la prevención del delito." },
  ];

let indice = 0;
let errores = 0;
let aciertos = 0;
let intentosRestantes = 4;

function iniciarJuego() {
  const input = document.getElementById("nombreJugador");
  nombre = input.value.trim();
  if (nombre === "") {
    alert("Por favor ingresa tu nombre.");
    return;
  }
  document.getElementById("pantalla-inicio").style.display = "none";
  document.getElementById("juego").style.display = "block";
  document.getElementById("btnSiguiente").style.display = "none";
  document.getElementById("nombreVisible").innerText = `👤 Participante: ${nombre}`;
  mostrarPalabra();
}

function mostrarPalabra() {
  const palabra = palabras[indice].clave.toUpperCase();
  const pista = palabras[indice].pista;
  intentosRestantes = 4;
  document.getElementById("pista").innerText = `Pista: ${pista}`;

  const palabraMostrada = palabra.split("").map(caracter => {
    return caracter === " " ? " " : "_";
  });

  document.getElementById("palabra").innerText = palabraMostrada.join("");
  document.getElementById("intentos").innerText = `Intentos restantes: ${intentosRestantes}`;
  document.getElementById("resultado").innerText = "";
  document.getElementById("btnSiguiente").style.display = "none";
  document.getElementById("imagenAhorcado").src = "ahorcado0.png";
  generarTeclado(palabra);
}

function generarTeclado(palabra) {
  const teclado = document.getElementById("teclado");
  teclado.innerHTML = "";

  const letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
  const numeros = "0123456789";

  const filaLetras = document.createElement("div");
  filaLetras.className = "fila-teclado";

  letras.split("").forEach(letra => {
    const btn = document.createElement("button");
    btn.innerText = letra;
    btn.classList.add("tecla");
    btn.onclick = () => verificarLetra(letra, palabra, btn);
    filaLetras.appendChild(btn);
  });

  const filaNumeros = document.createElement("div");
  filaNumeros.className = "fila-teclado";

  numeros.split("").forEach(letra => {
    const btn = document.createElement("button");
    btn.innerText = letra;
    btn.classList.add("tecla");
    btn.onclick = () => verificarLetra(letra, palabra, btn);
    filaNumeros.appendChild(btn);
  });

  teclado.appendChild(filaLetras);
  teclado.appendChild(filaNumeros);
}

function desactivarTeclado() {
  const botones = document.querySelectorAll("#teclado button.tecla");
  botones.forEach(btn => btn.disabled = true);
}

function verificarLetra(letra, palabra, boton) {
  const palabraActual = palabras[indice].clave.toUpperCase();
  let palabraMostrada = document.getElementById("palabra").innerText.split("");
  let acierto = false;

  palabraActual.split("").forEach((l, i) => {
    if (l === letra) {
      palabraMostrada[i] = letra;
      acierto = true;
    }
  });

  document.getElementById("palabra").innerText = palabraMostrada.join("");

  if (boton.classList.contains("tecla")) {
    boton.disabled = true;
    boton.classList.add(acierto ? "letra-correcta" : "letra-errada");
  }

  if (!acierto && intentosRestantes > 0) {
    intentosRestantes--;
    document.getElementById("intentos").innerText = `Intentos restantes: ${intentosRestantes}`;
    actualizarFiguraAhorcado();
  }

  if (palabraMostrada.join("") === palabraActual) {
    aciertos++;
    const fallos = 4 - intentosRestantes;
    const puntos = fallos === 0 ? 5 : 4;
    puntaje += puntos;

    document.getElementById("resultado").innerText = "¡Correcto!";
    desactivarTeclado();
    document.getElementById("btnSiguiente").style.display = "block";
  } else if (intentosRestantes === 0) {
    errores++;
    const letrasAdivinadas = palabraMostrada.filter(l => l !== "_").length;
    if (letrasAdivinadas >= 3) {
    puntaje += 2;
    }

    document.getElementById("resultado").innerText = `Fallaste. La palabra era: ${palabraActual}`;
    desactivarTeclado();
    document.getElementById("btnSiguiente").style.display = "block";
    actualizarFiguraAhorcado();
  }
}

function siguientePalabra() {
  indice++;
  if (indice < palabras.length) {
    mostrarPalabra();
  } else {
    participantes.push({ nombre, puntaje });
    localStorage.setItem("participantes", JSON.stringify(participantes));

    const ranking = participantes.sort((a, b) => b.puntaje - a.puntaje);

    let tabla = "<h3>🏆 Récord de participantes</h3><table border='1' style='margin:auto'><tr><th>Posición</th><th>Nombre</th><th>Puntaje</th></tr>";
    ranking.forEach((p, i) => {
      tabla += `<tr><td>${i + 1}</td><td>${p.nombre}</td><td>${p.puntaje}</td></tr>`;
    });
    tabla += "</table>";

    document.getElementById("pista").innerText = "";
    document.getElementById("palabra").innerText = "";
    document.getElementById("teclado").innerHTML = "";
    document.getElementById("intentos").innerText = "";
    document.getElementById("resultado").innerHTML = `
      <h2>✅ Juego terminado</h2>
      <p><strong>Participante:</strong> ${nombre}</p>
      <p><strong>Aciertos:</strong> ${aciertos} de ${palabras.length}</p>
      <p><strong>Puntaje total:</strong> ${puntaje} puntos</p>
      <p>📘 <em>Recuerda que el conocimiento normativo fortalece la cultura de la prevención en tu entorno laboral.</em></p>
      <p>🛡️ Sigue explorando el SG-SST y su marco legal para tomar decisiones informadas y seguras.</p>
      ${tabla}
    `;

    document.getElementById("btnSiguiente").style.display = "none";
  }
}

function actualizarFiguraAhorcado() {
  const imagen = document.getElementById("imagenAhorcado");
  const nivel = 4 - intentosRestantes
  imagen.src = `ahorcado${nivel}.png`;
  }
