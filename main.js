
let tareas = JSON.parse(localStorage.getItem('tareas')) || [];

// Función Constructora
class Tarea {
    constructor(descripcion) {
        
        this.id = Date.now(); 
        this.descripcion = descripcion;
        this.completada = false;
    }
}

// Variables DOM
const formularioTarea = document.getElementById('formulario-tarea');
const inputTarea = document.getElementById('input-tarea');
const listaTareasDOM = document.getElementById('lista-tareas');


// LocalStorage

function guardarTareas() {
   
    localStorage.setItem('tareas', JSON.stringify(tareas));
}


// Funciones Array

/**
 * Agrega un nuevo objeto Tarea al array y guarda.
 * @param {string} descripcion 
 */
function agregarTarea(descripcion) {
    const nuevaTarea = new Tarea(descripcion); 
    tareas.push(nuevaTarea);
    guardarTareas();
}

/**
 * Elimina una tarea por su ID.
 * @param {number} id - ID de la tarea a eliminar.
 */
function eliminarTarea(id) {
    // Filter
    tareas = tareas.filter(tarea => tarea.id !== id);
    guardarTareas();
}

/**
 * Alterna el estado 'completada' de una tarea.
 * @param {number} id - ID de la tarea a modificar.
 */
function alternarCompletada(id) {
    // findIndex
    const tareaIndex = tareas.findIndex(tarea => tarea.id === id);

    if (tareaIndex !== -1) {
        // Modifica el estado del objeto en el array
        tareas[tareaIndex].completada = !tareas[tareaIndex].completada;
        guardarTareas();
    }
}


// DOM

/**
 * Borra y vuelve a generar el HTML de la lista de tareas.
 */
function renderizarTareas() {
    
    listaTareasDOM.innerHTML = ''; 

    if (tareas.length === 0) {
        listaTareasDOM.innerHTML = '<p> ¡No tenes tareas pendientes! Usa el formulario para agregar una. </p>';
        return;
    }

    // Uso de Función ForEach
    tareas.forEach(tarea => {
        
        const divTarea = document.createElement('div');
        divTarea.classList.add('tarea-item');
        
        if (tarea.completada) {
            divTarea.classList.add('completada');
        }

        const spanDescripcion = document.createElement('span');
        spanDescripcion.textContent = tarea.descripcion;

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        
        btnEliminar.onclick = () => {
            eliminarTarea(tarea.id); 
            renderizarTareas(); 
        }; 

        const btnCompletar = document.createElement('button');
        btnCompletar.textContent = tarea.completada ? 'Deshacer' : 'Completar';
        
        btnCompletar.onclick = () => {
            alternarCompletada(tarea.id);
            renderizarTareas(); 
        }; 

        divTarea.appendChild(spanDescripcion);
        divTarea.appendChild(btnCompletar);
        divTarea.appendChild(btnEliminar);
        
        listaTareasDOM.appendChild(divTarea);
    });
}


// Event Listener

/**
 * Manejador del evento de envío del formulario.
 */
function manejarEnvioFormulario(e) {
    e.preventDefault(); 
    
    const descripcion = inputTarea.value.trim();

    if (descripcion) {
        agregarTarea(descripcion); 
        renderizarTareas();        
        inputTarea.value = '';     
    }
}


formularioTarea.addEventListener('submit', manejarEnvioFormulario);


// Inicialización

renderizarTareas();
