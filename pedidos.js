async function enviarPedido() {
  const productos = JSON.parse(localStorage.getItem("orden")) || [];

  const metodo = document.querySelector("#efectivo").checked ? "efectivo" : "tarjeta";
  const entrega = document.querySelector(".btn.active")?.textContent.toLowerCase();

  const response = await fetch("http://localhost:5000/api/pedidos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      metodo_pago: metodo,
      tipo_entrega: entrega,
      productos,
    }),
  });

  const resultado = await response.json();
  if (response.ok) {
    alert("¡Pedido enviado con éxito! #" + resultado.id);
    localStorage.removeItem("orden");
    location.href = "index.html";
  } else {
    alert(resultado.error || "Error al procesar el pedido.");
  }
}

function mostrarOrden() {
  const contenedor = document.querySelector(".main");
  const productos = JSON.parse(localStorage.getItem("orden")) || [];

  productos.forEach(p => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      <div class="imagen"></div>
      <div class="detalles">
        <p>${p.nombre_plato}</p>
        <p>Cantidad: ${p.cantidad}</p>
      </div>
      <div class="precio">
        <p>$${p.precio_unitario * p.cantidad}</p>
      </div>
    `;
    contenedor.insertBefore(div, document.querySelector(".botones"));
  });

  // Calcular totales
  const subtotal = productos.reduce((acc, p) => acc + p.precio_unitario * p.cantidad, 0);
  const iva = parseFloat((subtotal * 0.125).toFixed(2));
  const total = parseFloat((subtotal + iva).toFixed(2));

  document.querySelector(".subtotal span:last-child").textContent = `$${subtotal.toFixed(2)}`;
  document.querySelector(".IVA span:last-child").textContent = `$${iva.toFixed(2)}`;
  document.querySelector(".total span:last-child").textContent = `$${total.toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  mostrarOrden();
});
const botonesEntrega = document.querySelectorAll(".botones .btn");
  botonesEntrega.forEach(boton => {
    boton.addEventListener("click", () => {
      botonesEntrega.forEach(b => b.classList.remove("active"));
      boton.classList.add("active");
    });
  });
