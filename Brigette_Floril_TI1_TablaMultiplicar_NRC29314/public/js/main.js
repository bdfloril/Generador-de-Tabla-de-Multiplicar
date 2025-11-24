
// OBTENER ELEMENTOS DEL DOM

const numeroInput = document.getElementById("numeroInput");
const btnGenerar = document.getElementById("btnGenerar");
const resultados = document.getElementById("resultados");
const alerta = document.getElementById("alerta");

// EVENTOS

btnGenerar.addEventListener("click", generarTabla);

// Generar al presionar Enter en el input

numeroInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") generarTabla();
});

// ================================================
// FUNCIÓN PRINCIPAL: Generar Tabla
// - Requisitos: Sólo aceptar enteros entre 1 y 12 (inclusive)
// - Usar do...while para generar multiplicadores 1 al 12
// ================================================
function generarTabla() {

    // Obtener valor y convertir a número entero
    // parseFloat para permitir captura de "17.0" pero luego validamos entero
    const valorRaw = numeroInput.value;
    const numero = Number(valorRaw); // Number() permite NaN si no es número

    // ---------------------------------------------------------------------
    // VALIDACIÓN: Debe ser número, entero y estar entre 1 y 12 (inclusive)
    // ---------------------------------------------------------------------
    const esNumero = !Number.isNaN(numero);
    const esEntero = Number.isInteger(numero);
    const dentroRango = numero >= 1 && numero <= 12;

    if (!esNumero || !esEntero || !dentroRango) {
        // Mostrar alerta visible con mensaje específico
        alerta.textContent = "Por favor, ingresa un número entero entre 1 y 12.";
        alerta.classList.remove("d-none");

        // Marcar input como inválido visualmente
        numeroInput.classList.add("is-invalid");

        // Limpiar resultados previos
        resultados.innerHTML = "";
        return;
    }

    // Si es válido, quitar estilos de error y ocultar alerta
    alerta.classList.add("d-none");
    numeroInput.classList.remove("is-invalid");

    // Limpiar área de resultados antes de generar
    resultados.innerHTML = "";

    // Crear contenedor para la tabla (card)
    const tablaDiv = document.createElement("div");
    tablaDiv.className = "card shadow-lg";

    tablaDiv.innerHTML = `
        <div class="table-header">
            <h4 class="mb-0 text-center">Tabla del ${numero}</h4>
        </div>

        <table class="table table-striped mb-0">
            <thead>
                <tr>
                    <th class="text-center">Operación</th>
                    <th class="text-center">Resultado</th>
                </tr>
            </thead>
            <tbody id="tablaContenido"></tbody>
        </table>
    `;

    const tablaContenido = tablaDiv.querySelector("#tablaContenido");

    // ======================================================================
    // CICLO DO...WHILE: Genera multiplicadores desde 1 hasta 12 (inclusive)
    // - Garantiza que se ejecute al menos una vez
    // - i empieza en 1 y la condición de continuación es i <= 12
    // ======================================================================
    let i = 1;
    do {
        const resultado = numero * i;

        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td class="text-center"><strong>${numero} x ${i} =</strong></td>
            <td class="text-center"><span class="resultado-numero">${resultado}</span></td>
        `;
        tablaContenido.appendChild(fila);

        i++;
    } while (i <= 12); // ← Condición del 1 al 12

    // Agregar la tabla completa al DOM
    resultados.appendChild(tablaDiv);
}