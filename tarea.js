// 1. Inyectar Títulos Dinámicamente
const contenedorTitulos = document.getElementById("contenedor");

const titulo = document.createElement("h1");
titulo.textContent = "Mi Lista de Tareas";

const subtitulo = document.createElement("h2");
subtitulo.textContent = "Michel Vanesa Calderon Montero";

contenedorTitulos.appendChild(titulo);
contenedorTitulos.appendChild(subtitulo);

// 2. Variables y Referencias
const formulario = document.getElementById("usuario");
const input = document.getElementById("inputTarea");
const lista = document.getElementById("contLista");
const numPendientes = document.getElementById("numPendientes");
const numCompletadas = document.getElementById("numCompletadas");

let pendientes = 0;
let completadas = 0;
let idCounter = 0;

// 3. Evento Submit
formulario.addEventListener("submit", function(e) {
    e.preventDefault();
    const texto = input.value.trim();

    if (texto === "") {
        input.style.borderColor = "var(--danger)";
        setTimeout(() => input.style.borderColor = "transparent", 2000);
        return;
    }

    crearTarea(texto);
    input.value = "";
});

// 4. Función Crear Tarea
function crearTarea(texto) {
    idCounter++;

    const article = document.createElement("article");
    article.classList.add("tareas");
    article.setAttribute("id", `tarea-${idCounter}`);

    article.innerHTML = `
        <label>
            <input type="checkbox" class="check-tarea">
            <span>${texto}</span>
        </label>
        <i class="fa-solid fa-trash-can borrar"></i>
    `;

    lista.appendChild(article);
    pendientes++;
    actualizarEstadistica();

    const checkbox = article.querySelector(".check-tarea");
    const iconoBorrar = article.querySelector(".borrar");
    const textoSpan = article.querySelector("span");

    // Evento Completar
    checkbox.addEventListener("change", function() {
        if (checkbox.checked) {
            completadas++;
            pendientes--;
            textoSpan.style.textDecoration = "line-through";
            textoSpan.style.opacity = "0.5";
        } else {
            completadas--;
            pendientes++;
            textoSpan.style.textDecoration = "none";
            textoSpan.style.opacity = "1";
        }
        actualizarEstadistica();
    });

    // Evento Eliminar
    iconoBorrar.addEventListener("click", function() {
        if (checkbox.checked) {
            completadas--;
        } else {
            pendientes--;
        }
        article.style.opacity = "0";
        article.style.transform = "scale(0.9)";
        setTimeout(() => {
            article.remove();
            actualizarEstadistica();
        }, 200);
    });
}

function actualizarEstadistica() {
    numPendientes.textContent = pendientes;
    numCompletadas.textContent = completadas;
}