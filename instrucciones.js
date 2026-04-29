let tablero = [1,2,3,4,5,6,7,8,""];

mezclarSeguro();
render();

function mezclarSeguro() {
  for (let i = 0; i < 50; i++) {
    let vacio = tablero.indexOf("");

    let movimientos = [];

    if (vacio % 3 !== 0) movimientos.push(vacio - 1);
    if (vacio % 3 !== 2) movimientos.push(vacio + 1);
    if (vacio - 3 >= 0) movimientos.push(vacio - 3);
    if (vacio + 3 < 9) movimientos.push(vacio + 3);

    let random = movimientos[Math.floor(Math.random() * movimientos.length)];

    [tablero[vacio], tablero[random]] = [tablero[random], tablero[vacio]];
  }
}

function mover(index) {
  let vacio = tablero.indexOf("");

  let movimientos = [];

  if (index % 3 !== 0) movimientos.push(index - 1);
  if (index % 3 !== 2) movimientos.push(index + 1);
  if (index - 3 >= 0) movimientos.push(index - 3);
  if (index + 3 < 9) movimientos.push(index + 3);

  if (movimientos.includes(vacio)) {
    [tablero[index], tablero[vacio]] = [tablero[vacio], tablero[index]];
    render();
    verificarVictoria();
  }
}

function render() {
  let celdas = document.getElementsByClassName("cell");

  for (let i = 0; i < tablero.length; i++) {
    celdas[i].textContent = tablero[i];
    celdas[i].classList.toggle("empty", tablero[i] === "");
  }
}

function verificarVictoria() {
  if (JSON.stringify(tablero) === JSON.stringify([1,2,3,4,5,6,7,8,""])) {
    document.getElementById("mensaje").textContent = "🎉 ¡Ganaste!";
  }
}

function reiniciar() {
  tablero = [1,2,3,4,5,6,7,8,""];
  mezclarSeguro();
  render();
  document.getElementById("mensaje").textContent = "";
}