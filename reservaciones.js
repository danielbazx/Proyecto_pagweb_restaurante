async function enviarReservacion(nombre, fecha, cantidad) {
  const response = await fetch("http://localhost:5000/api/reservaciones", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre_cliente: nombre, fecha, cantidad })
  });
  const resultado = await response.json();
  console.log(resultado);
}

