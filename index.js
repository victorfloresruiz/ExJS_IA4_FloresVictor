import { tareas } from "./data.js";

const lista = document.querySelector("#listaTareas");
const inputTarea = document.querySelector("#tarea");
const selectPrioridad = document.querySelector("#prioridad");
const boton = document.querySelector("#btnAgregar");

function mostrarTareas() {
  let html = "";

  for (let i = 0; i < tareas.length; i++) {
    html += `
      <div class="task prio-${tareas[i].prioridad}">
        <p>${tareas[i].tarea}</p>
        <p>Prioritat: ${tareas[i].prioridad}</p>
        <p>Estat: ${tareas[i].estado}</p>
      </div>`;
  }

  lista.innerHTML = html;
}

mostrarTareas();

boton.addEventListener("click", function (e) {
  const texto = inputTarea.value;
  const prioridad = selectPrioridad.value;

  tareas.push({
    tarea: texto,
    prioridad: prioridad,
    estado: "pendiente"
  });

  inputTarea.value = "";

  mostrarTareas();
});


