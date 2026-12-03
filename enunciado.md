# 25 · Velocímetro — WebSockets y geolocalización

Crea una aplicación que envíe la ubicación del móvil a un servidor mediante **WebSocket** y muestre la **velocidad estimada en km/h**.

## Requisitos

1. Crea un cliente con HTML y JavaScript y un servidor con **Node.js y `ws`**. La página mostrará el estado de conexión, la latitud, la longitud y la velocidad.
2. Al pulsar **Iniciar**, abre el WebSocket y comienza el seguimiento con `navigator.geolocation.watchPosition()`. Envía cada nueva posición como JSON con `latitud`, `longitud` y el `timestamp` de la medición.
3. El servidor guardará la posición anterior de cada conexión. Cuando reciba otra, calculará la distancia y el tiempo transcurrido para obtener la velocidad. Se facilitará una función para calcular la distancia entre coordenadas.
4. Devuelve el resultado al cliente que envió la posición y actualiza la pantalla. Con la primera posición, muestra **«Esperando otra posición»**.
5. Al pulsar **Detener**, cancela el seguimiento con `clearWatch()` y cierra el WebSocket. Cada nuevo inicio comenzará desde cero.
6. Muestra un mensaje si se deniega el permiso de ubicación o se pierde la conexión.

## Cálculo en el servidor

```text
tiempoSegundos = (timestampActual − timestampAnterior) / 1000
velocidadKmH = (distanciaMetros / tiempoSegundos) × 3,6
```

Descarta las mediciones cuyo tiempo transcurrido sea cero o negativo.

**Ejemplo:** recorrer 15 metros en 5 segundos equivale a **10,8 km/h**.

## Prueba y entrega

Para probarlo desde el móvil, utiliza **HTTPS y `wss://`**, con permiso de ubicación y la página visible. Una dirección `http://192.168…` no permite utilizar la geolocalización como un contexto seguro.

La velocidad será aproximada por la precisión de las posiciones. Conserva las coordenadas únicamente en memoria durante la prueba.

**Entrega:** cliente, servidor e instrucciones breves de ejecución. Comprueba el inicio, el cálculo y la parada.

**Ampliación opcional:** mostrar la posición en un mapa mediante un módulo ya preparado.