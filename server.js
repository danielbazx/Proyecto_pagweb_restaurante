const express = require("express");
const cors = require("cors");
const conexion = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const reservasRouter = require("./routes/Rreservaciones"); 
app.use("/api/reservas", reservasRouter);
const reseñasRouter = require("./routes/Rresenas");
app.use("/api/resenas", reseñasRouter);
const pedidosRouter = require("./routes/Rpedidos");
app.use("/api/pedidos", pedidosRouter);

app.listen(5000, () => console.log("Servidor corriendo en el puerto 5000"));