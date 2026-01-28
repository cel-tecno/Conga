const socket = io();
let contador = 1;

socket.on("connect", () => {
  console.log("Conectado al servidor");
});

socket.on("mensaje", (num) => {
  const carta = document.createElement("div");
  carta.className = "carta";
  carta.innerText = "Carta " + num;
  document.getElementById("mesa").appendChild(carta);
});

function agregarCarta(){
  socket.emit("mensaje", contador++);
}