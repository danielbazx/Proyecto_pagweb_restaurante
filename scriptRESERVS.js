document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formReserva");
    const botonesPersonas = document.querySelectorAll(".btn-personas");
    const campoPersonas = document.getElementById("numPersonas");
    const modal = document.getElementById("modalConfirmacion");
    const resumenReserva = document.getElementById("resumenReserva");
    const btnConfirmar = document.getElementById("btnConfirmar");
    const btnCancelar = document.getElementById("btnCancelar");
    
    let confirmarDatos = {}; // Guardar datos antes de confirmar

    // Capturar el número de personas desde los botones
    botonesPersonas.forEach(button => {
        button.addEventListener("click", function () {
            campoPersonas.value = this.textContent;
            botonesPersonas.forEach(b => b.classList.remove("activo"));
            this.classList.add("activo");
        });
    });

    // Manejo del envío del formulario (solo mostrar modal)
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const nombre = form.nombre.value.trim();
        const telefono = form.telefono.value.trim();
        const email = form.email.value.trim();
        const cantidad = parseInt(campoPersonas.value);
        const fecha = form.fecha.value;

        if (!nombre || !telefono || !email || isNaN(cantidad) || !fecha) {
            alert("Por favor, completa todos los campos correctamente.");
            return;
        }

        // Guardar los datos en una variable global antes de confirmar
        confirmarDatos = { nombre_cliente: nombre, fecha, cantidad };

        // Mostrar resumen en el modal
        resumenReserva.innerHTML = `
            <p><strong>Nombre:</strong> ${nombre}</p>
            <p><strong>Teléfono:</strong> ${telefono}</p>
            <p><strong>Correo:</strong> ${email}</p>
            <p><strong>Fecha:</strong> ${fecha}</p>
            <p><strong>Cantidad:</strong> ${cantidad} persona(s)</p>
        `;

        // Mostrar el modal solo ahora
        modal.style.display = "flex";
    });

    // Evento del botón "Sí" (Confirmar reservación)
    btnConfirmar.onclick = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/reservas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(confirmarDatos)
            });

            const resultado = await response.json();
            console.log("Reserva confirmada:", resultado);

            if (response.ok) {
                alert("¡Reservación registrada con éxito!");
                form.reset();
                campoPersonas.value = "";
                botonesPersonas.forEach(b => b.classList.remove("activo"));
            } else {
                alert(`Error: ${resultado.error || "Ocurrió un problema al guardar la reservación."}`);
            }
        } catch (error) {
            console.error("Error de red:", error);
            alert("No se pudo completar la reservación.");
        }

        modal.style.display = "none";
    };

    // Evento del botón "No" (Cancelar reservación)
    btnCancelar.onclick = () => {
        modal.style.display = "none";
    };
});