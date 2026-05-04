/**
 * EJERCICIO DE PRACTICA: GESTOR DE TAREAS (jQuery)
 * Modulo: jQuery - "Write less, do more"
 */

$(document).ready(function () {

    // --- CONFIGURACION INICIAL ---
    // Declara aqui las expresiones regulares que necesites para las validaciones
    const taskPattern = /^.{3,}$/;
    const namePattern = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ\s'-]{2,}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validarNuevaTarea() {
        const texto = $("#nueva-tarea").val().trim();
        const prioridad = $("#prioridad").val();
        const esTextoValido = taskPattern.test(texto);
        const hayPrioridad = prioridad !== "";

        $("#btn-agregar").prop("disabled", !(esTextoValido && hayPrioridad));
    }

    function validarRadioBoletin() {
        return $('input[name="boletin"]').is(":checked");
    }

    function validarFormularioCompleto() {
        const nombreValido = checkInput("#nombre", namePattern);
        const apellidosValidos = checkInput("#apellidos", namePattern);
        const emailValido = checkInput("#email", emailPattern);
        const edadValida = $("#edad").val() !== "";
        const comentarioValido = checkTextarea("#comentario");
        const checksValidos = checkChecks();

        $("#edad").toggleClass("error", !edadValida);

        return nombreValido &&
            apellidosValidos &&
            emailValido &&
            edadValida &&
            comentarioValido &&
            checksValidos;
    }


    // --- CAPITULO 1 & 2: CONCEPTOS Y USO ---
    
    /**
     * RETO 1: Selector y Estado Inicial
     * Al cargar la pagina, asegurate de que el boton '#btn-agregar' 
     * este desactivado (disabled)
     */
    $("#btn-agregar").prop("disabled", true);


    /**
     * RETO 2: Carga de Libreria
     * Verifica en el HTML que la libreria se carga correctamente 
     * mediante CDN antes de este script
     */
    if (typeof jQuery === "undefined") {
        console.error("jQuery no se ha cargado correctamente.");
        return;
    }


    // --- CAPITULO 3: METODOS, EVENTOS Y DOM ---

    /**
     * RETO 3: Seleccion y Eventos de Teclado
     * Crea un evento que escuche cuando el usuario escribe ('keyup') en '#nueva-tarea'
     * Dentro, llama a una funcion que valide si el texto cumple el patron requerido (no vacio y al menos 3 caracteres).
     */
    $("#nueva-tarea").on("keyup", validarNuevaTarea);


    /**
     * RETO 4: Manipulacion del DOM (Adicion)
     * Configura el evento 'click' para '#btn-agregar'.
     * Debe obtener el valor del input y anadir un nuevo <li> 
     * al final de '#lista-tareas' usando el metodo adecuado
     */
    $("#btn-agregar").on("click", function () {
        const texto = $("#nueva-tarea").val().trim();
        const prioridad = $("#prioridad").val();
        const $li = $("<li>");
        const $texto = $("<span>").text(texto);
        const $botonBorrar = $("<button>")
            .addClass("btn-borrar")
            .attr("type", "button")
            .text("Eliminar");

        $li.append($texto, $botonBorrar);

        if (prioridad === "urgente") {
            $li.addClass("urgente");
        }

        $("#lista-tareas").append($li);
        $("#nueva-tarea").val("");
        $("#prioridad").val("");
        validarNuevaTarea();
        mostrarMensajeExito();
    });


    /**
     * RETO 5: Efectos Visuales
     * Tras anadir una tarea, haz que el mensaje '#mensaje-exito' aparezca 
     * con un fundido de entrada, espere un segundo y desaparezca
     * Intenta usar el encadenamiento de sentencias (chaining).
     */
    function mostrarMensajeExito() {
        $("#mensaje-exito").stop(true, true).fadeIn(300).delay(1000).fadeOut(300);
    }


    /**
     * RETO 6: Modificacion de CSS y Clases
     * Crea un evento para que, al hacer clic en un <li>, se alterne (toggle) 
     * la clase '.completado' para tachar el texto
     */
    $("#lista-tareas").on("click", "li", function () {
        $(this).toggleClass("completado");
    });


    /**
     * RETO 7: Eliminacion de Elementos
     * Programa el boton '#btn-vaciar' para que borre TODO el contenido 
     * de la lista sin eliminar el contenedor <ul>
     */
    $("#btn-vaciar").on("click", function () {
        $("#lista-tareas").empty();
    });

    $("#lista-tareas").on("click", ".btn-borrar", function (event) {
        event.stopPropagation();
        $(this).closest("li").remove();
    });


    // --- CAPITULO 4: VALIDACION AVANZADA ---

    /**
     * RETO 8: Validacion de Select
     * Modifica la logica de activacion del boton para que, ademas del texto, 
     * sea obligatorio haber seleccionado una prioridad en el <select>
     */
    $("#prioridad").on("change", validarNuevaTarea);


    /**
     * RETO 9: Gestion de Atributos
     * Crea las funciones auxiliares 'activarBoton' y 'desactivarBoton' 
     * que manipulen el atributo 'disabled' del boton de envio
     */
    function activarBoton() {
        $("#btn-enviar-form").removeAttr("disabled");
    }

    function desactivarBoton() {
        $("#btn-enviar-form").attr("disabled", "disabled");
    }


    /**
     * RETO 10: Validacion Modular de Inputs
     * Crea la funcion 'checkInput(idInput, pattern)' que use .match() para 
     * validar Nombre, Apellidos y Email segun sus expresiones regulares
     */
    function checkInput(idInput, pattern) {
        const valor = $(idInput).val().trim();
        const esValido = valor.match(pattern) !== null;

        $(idInput).toggleClass("error", !esValido);
        return esValido;
    }

    /**
     * RETO 11: Validacion de Textarea
     * Implementa 'checkTextarea(idText)' que devuelva true solo si la 
     * longitud del texto es mayor a 12 caracteres
     */
    function checkTextarea(idText) {
        const texto = $(idText).val().trim();
        const esValido = texto.length > 12;

        $(idText).toggleClass("error", !esValido);
        return esValido;
    }

    /**
     * RETO 12: Validacion de Checkbox y Radio
     * Usa el metodo .is(":checked") para validar que el checkbox '#legal' 
     * este marcado y que se haya elegido una opcion en el radio 'boletin'
     */
    function checkChecks() {
        const legalValido = $("#legal").is(":checked");
        const boletinValido = validarRadioBoletin();

        $("#legal").toggleClass("error", !legalValido);
        $(".radio-group").toggleClass("error", !boletinValido);

        return legalValido && boletinValido;
    }

    $("#legal, input[name='boletin']").on("change", function () {
        checkChecks();
    });

    /**
     * RETO 13: El Controlador Global (checkForm)
     * Crea la funcion 'checkForm(idForm)' que escuche los eventos 'change' y 'keydown' 
     * en todo el formulario. Si TODAS las funciones anteriores devuelven true, 
     * usa 'removeAttr("disabled")' para habilitar el boton
     */
    function checkForm(idForm) {
        $(idForm).on("change keydown", "input, textarea, select", function () {
            setTimeout(function () {
                if (validarFormularioCompleto()) {
                    activarBoton();
                } else {
                    desactivarBoton();
                }
            }, 0);
        });
    }

    desactivarBoton();
    checkForm("#contacto");

    $("#contacto").on("submit", function (event) {
        if (!validarFormularioCompleto()) {
            event.preventDefault();
            desactivarBoton();
        }
    });

});
