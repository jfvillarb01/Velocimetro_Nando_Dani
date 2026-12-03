const socket = io();
const iniciarRuta = document.getElementById("compartir-ruta");
const pararRuta = document.getElementById("detener-ruta");
const coordenadasRuta = document.getElementById("coordenadas-ruta");
let seguimientoRuta = null;

function detenerRuta() {
    if (seguimientoRuta !== null) navigator.geolocation.clearWatch(seguimientoRuta);
    seguimientoRuta = null;
    pararRuta.disabled = true;
}

socket.on("connect", () => { iniciarRuta.disabled = false; });
iniciarRuta.addEventListener("click", () => {
    if (seguimientoRuta !== null || !socket.connected) return;
    if (!navigator.geolocation) {
        coordenadasRuta.textContent = "Geolocalización no disponible";
        return;
    }
    pararRuta.disabled = false;
    seguimientoRuta = navigator.geolocation.watchPosition((posicion) => {
        if (socket.connected) {
            socket.emit("posicion", {
                latitud: posicion.coords.latitude,
                longitud: posicion.coords.longitude,
                timestamp: posicion.timestamp
            });
        }
    }, () => {
        detenerRuta();
        coordenadasRuta.textContent = "No se pudo obtener la ubicación o se denegó el permiso";
    });

});

pararRuta.addEventListener("click", detenerRuta);
socket.on("posicion", (dato) => {
    coordenadasRuta.textContent = dato.jugador + ": " + dato.latitud + ", " + dato.longitud +
        " (" + dato.timestamp + ")";
});

socket.on("disconnect", () => {
    detenerRuta();
    iniciarRuta.disabled = true;
    coordenadasRuta.textContent = "Conexión perdida";
});

socket.on("connect_error", () => {
    coordenadasRuta.textContent = "No se pudo conectar al servidor";
});