// ======================================================
// Mario Baez
// WADE1000L - Front End Programming
// Tarea 6.1 - JavaScript
// ======================================================

// Variable global
let nombreEstudio = "Code Solutions";

// Arreglo
let servicios = [
    "Diseño Web",
    "Desarrollo Front-End",
    "Optimización Web",
    "Soporte Técnico"
];

// Objeto
let proyectoCliente = {
    nombre: "Panaderia Central",
    cliente: "Tienda Virtual",
    avance: 50,
    activo: false
};

// Función para mostrar resultados
function mostrarResultado(texto) {
    document.getElementById("resultado").innerHTML = texto;
}

// ======================================================
// CONDICIONALES
// ======================================================

function evaluarProyecto() {

    let avance = proyectoCliente.avance;
    let mensaje = "";

    if (avance >= 80) {
        mensaje = "El proyecto está casi listo para revisión final.";
    }
    else if (avance >= 50) {
        mensaje = "El proyecto todavía está en progreso.";
    }
    else {
        mensaje = "El proyecto necesita más trabajo.";
    }

    console.log("Evaluación del proyecto");
    console.log("Avance:", avance);

    mostrarResultado(
        `
        <h4>Estado del proyecto</h4>

        <p><strong>Proyecto:</strong> ${proyectoCliente.nombre}</p>

        <p><strong>Avance:</strong> ${avance}%</p>

        <p>${mensaje}</p>
        `
    );
}

// ======================================================
// ARREGLOS Y BUCLES
// ======================================================

function mostrarServicios() {

    let salida = `
        <h4>Servicios disponibles</h4>
        <ul>
    `;

    // FOR
    for (let i = 0; i < servicios.length; i++) {

        salida += `
            <li>${servicios[i]}</li>
        `;

        console.log(servicios[i]);
    }

    salida += "</ul>";

    // WHILE
    let contador = 1;

    while (contador <= 3) {
        console.log("While #" + contador);
        contador++;
    }

    // DO WHILE
    let intento = 1;

    do {
        console.log("Do While #" + intento);
        intento++;
    }
    while (intento <= 3);

    mostrarResultado(salida);
}

// ======================================================
// OBJETOS
// ======================================================

function mostrarObjeto() {

    console.log(proyectoCliente);

    mostrarResultado(
        `
        <h4>Ficha del cliente</h4>

        <p><strong>Proyecto:</strong> ${proyectoCliente.nombre}</p>

        <p><strong>Cliente:</strong> ${proyectoCliente.cliente}</p>

        <p><strong>Avance:</strong> ${proyectoCliente.avance}%</p>

        <p><strong>Activo:</strong> ${proyectoCliente.activo}</p>
        `
    );
}

// ======================================================
// ALCANCE
// ======================================================

function probarAlcance() {

    let variableLocal =
        "Variable Modificada Para Prueba.";

    console.log("Variable global:", nombreEstudio);
    console.log("Variable local:", variableLocal);

    mostrarResultado(
        `
        <h4>Alcance de variables</h4>

        <p><strong>Variable global:</strong>
        ${nombreEstudio}</p>

        <p><strong>Variable local:</strong>
        ${variableLocal}</p>
        `
    );
}

// ======================================================
// CLAUSURA
// ======================================================

function crearContador() {

    let contador = 0;

    return function () {

        contador++;

        console.log("Contador:", contador);

        mostrarResultado(
            `
            <h4>Contador de revisiones</h4>

            <p>
            La función interna recuerda el valor
            anterior del contador.
            </p>

            <p>
            <strong>Revisión número:</strong>
            ${contador}
            </p>
            `
        );
    };
}

// Clausura guardada
let contadorGuardado = crearContador();

// Función llamada por el botón
function probarClausura() {
    contadorGuardado();
}

// ======================================================
// FUNCIÓN GENERAL
// ======================================================

function revisarTodo() {

    console.log("=== REVISIÓN GENERAL ===");

    evaluarProyecto();

    console.log("Servicios:");
    mostrarServicios();

    console.log("Objeto:");
    mostrarObjeto();

    console.log("Alcance:");
    probarAlcance();

    console.log("=== FIN ===");

    mostrarResultado(
        `
        <h4>Revisión completada</h4>

        <p>
        Se revisaron ejemplos de:
        </p>

        <ul>
            <li>Variables</li>
            <li>Tipos de datos</li>
            <li>Condicionales</li>
            <li>Bucles</li>
            <li>Funciones</li>
            <li>Arreglos</li>
            <li>Objetos</li>
            <li>Alcance</li>
            <li>Clausuras</li>
        </ul>

        <p>
        También se generó información en la consola
        utilizando console.log().
        </p>
        `
    );
}