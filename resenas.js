async function enviarOpinion(nombre, comentario, calificacion) {
  const response = await fetch("http://localhost:5000/api/resenas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario: nombre, comentario, calificacion })
  });
  const resultado = await response.json();
  console.log(resultado);
}
