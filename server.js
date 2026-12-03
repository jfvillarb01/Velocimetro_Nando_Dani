import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";

const app = express();
const servidor = createServer(app);
const io = new Server(servidor);
app.use(express.static("public"));

io.on("connection", (socket) => {
    socket.on("chat", (mensaje) => {
        if (!mensaje || typeof mensaje.texto !== "string") return;
        const texto = mensaje.texto.trim();
        if (!texto || texto.length > 300) return;

        io.emit("chat", {
            jugador: socket.id.slice(0, 4),
            texto
        });
    });
    socket.on("posicion", (dato) => {
        if (!dato || !Number.isFinite(dato.latitud) || !Number.isFinite(dato.longitud) ||
            !Number.isFinite(dato.timestamp)) return;
        if (Math.abs(dato.latitud) > 90 || Math.abs(dato.longitud) > 180) return;

        console.log(dato);

        io.emit("posicion", {
            jugador: socket.id.slice(0, 4),
            latitud: dato.latitud,
            longitud: dato.longitud,
            timestamp: dato.timestamp
        });
    });

});



servidor.listen(3000, () => console.log("Partida en http://localhost:3000"));