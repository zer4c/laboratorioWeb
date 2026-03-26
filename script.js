var inicial = "rgb(70, 163, 181)";
var colorJugador1 = "rgb(219, 226, 233)";
var colorJugador2 = "rgb(17, 14, 14)";
var turno = 0;

function jugarTurno(x, y) {
  cambiarColor(x, y);
  propagacion(x, y);
  if (turno === 0) {
    turno = 1;
  } else {
    turno = 0;
  }
  verificarGanador();
}

function cambiarColor(x, y) {
  let nombre = "botonsito" + x + "" + y;
  const doc = document.getElementById(nombre);

  if (turno === 0) {
    doc.style.backgroundColor = colorJugador1;
  } else {
    doc.style.backgroundColor = colorJugador2;
  }
}

function propagacion(x, y) {
  var pos = [
    [1, -1, 0, 0, 1, 1, -1, -1],
    [0, 0, 1, -1, -1, 1, -1, 1],
  ];
  for (let i = 0; i < 8; i++) {
    let x1 = x + pos[0][i];
    let y1 = y + pos[1][i];
    if (x1 < 0 || y1 >= 4 || x1 >= 4 || y1 < 0) {
      continue;
    }
    cambiarColor(x1, y1);
  }
}

function verificarGanador() {
  let color1 = 0;
  let color2 = 0;
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      let nombre = "botonsito" + i + "" + j;
      const doc = document.getElementById(nombre);
      const color = getComputedStyle(doc);
      if (color.backgroundColor === colorJugador1) {
        color1++;
      } else if (color.backgroundColor === colorJugador2) {
        color2++;
      }
    }
  }
  const doc = document.getElementById("MensajeGanador");
if (color1 === 16) {
    doc.innerText = "El Jugador 1 ha ganado";
  } else if (color2 === 16) {
    doc.innerText = "El Jugador 2 ha ganado";
  }
}
