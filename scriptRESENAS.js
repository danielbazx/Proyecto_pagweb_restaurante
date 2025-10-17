document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.querySelector(".reseñas");
    const btnNueva = document.querySelector(".new-reseña");
    const modal = document.getElementById("modalReseña");
    const btnEnviar = document.getElementById("btnEnviarReseña");
    const btnCancelar = document.getElementById("btnCancelarReseña");

    const inputNombre = document.getElementById("inputNombre");
    const inputComentario = document.getElementById("inputComentario");
    const inputEstrellas = document.getElementById("inputEstrellas");

    // Cargar reseñas desde el servidor
    async function cargarResenas() {
        try {
            const response = await fetch("http://localhost:5000/api/resenas");
            const resenas = await response.json();
            contenedor.innerHTML = ""; // Vaciar reseñas actuales

            resenas.forEach(({ usuario, comentario, calificacion }) => {
                const estrellas = "★".repeat(calificacion);
                const div = document.createElement("div");
                div.className = "reseña";
                div.innerHTML = `
          <div class="contenido">
            <div class="usu-cal">
              <p class="usuario">${usuario}</p>
              <p class="calificacion">${estrellas}</p>
            </div>
            <p>${comentario}</p>
          </div>
        `;
                contenedor.appendChild(div);
            });
        } catch (err) {
            console.error("Error al cargar reseñas:", err);
        }
    }

    // Mostrar y ocultar modal
    btnNueva.addEventListener("click", () => modal.style.display = "flex");
    btnCancelar.addEventListener("click", () => modal.style.display = "none");

    // Enviar nueva reseña
    btnEnviar.addEventListener("click", async () => {
        const usuario = inputNombre.value.trim();
        const comentario = inputComentario.value.trim();
        const calificacion = parseInt(inputEstrellas.value);

        if (!usuario || !comentario || isNaN(calificacion) || calificacion < 1 || calificacion > 5) {
            alert("Completa todos los campos correctamente.");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/api/resenas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ usuario, comentario, calificacion })
            });
            const resultado = await response.json();

            if (!response.ok) {
                // Mostrar el mensaje personalizado del backend como un pop-up
                alert(resultado.error || "Ocurrió un error al enviar tu reseña.");
                return;
            }
            
            console.log("Reseña enviada:", resultado);
            modal.style.display = "none";
            inputNombre.value = "";
            inputComentario.value = "";
            inputEstrellas.value = "";
            cargarResenas(); // Refrescar la lista
        } catch (err) {
            console.error("Error al enviar reseña:", err);
        }
    });

    // Cargar al inicio
    cargarResenas();
});
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("modalReseña");
    const btnAbrir = document.querySelector(".new-reseña");
    const btnCerrar = document.getElementById("btnCancelarReseña");

    // Abrir el modal
    btnAbrir.addEventListener("click", () => {
        modal.style.display = "flex";
        document.body.style.overflow = "hidden"; // bloquear scroll
    });

    // Cerrar el modal
    btnCerrar.addEventListener("click", () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    });
});
