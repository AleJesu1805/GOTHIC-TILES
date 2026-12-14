const { dir } = require("console");
const fs = require("fs");
const { json } = require("stream/consumers");
const util = require("util");
const config = fs.readFileSync("js/config.js", "utf-8");
const cancionesDir = fs.readdirSync("assets/audio/canciones");
const carpetasTempos = "js/tempos";
const dirObjectCanciones = "js/cancionesObject.json";

const extensionesAudio = [
  ".aac",
  ".aif",
  ".aiff",
  ".alac",
  ".amr",
  ".flac",
  ".m4a",
  ".m4b",
  ".mid",
  ".midi",
  ".mp2",
  ".mp3",
  ".mpc",
  ".oga",
  ".ogg",
  ".opus",
  ".ra",
  ".ram",
  ".wav",
  ".wma",
  ".webm",
];

function quitarExtensionAudio(nombreArchivo) {
  const extension = extensionesAudio.find((posibleExtension) =>
    nombreArchivo.toLowerCase().endsWith(posibleExtension),
  );

  return extension ? nombreArchivo.slice(0, -extension.length) : nombreArchivo;
}

function obtenerNombreTiempo(nombreArchivo) {
  const nombreSinExtension = quitarExtensionAudio(nombreArchivo);
  const separadorArtista = nombreSinExtension.indexOf(" - ");
  const nombreCancion =
    separadorArtista === -1
      ? nombreSinExtension
      : nombreSinExtension.slice(separadorArtista + 3);

  return nombreCancion
    .replaceAll(" ", "")
    .replaceAll(".", "")
    .replaceAll("-", "");
}

function crearJsonDeCanciones() {
  let contenido = "{";
  cancionesDir.forEach((cancion, indice) => {
    const nombreSinExtension = quitarExtensionAudio(cancion);
    let objectName = `"${nombreSinExtension
      .replaceAll(" ", "")
      .replaceAll("-", "")
      .replaceAll(".", "")}"`;
    let tittle = `"${nombreSinExtension}"`;
    let tiemposUrl = `${carpetasTempos}/${obtenerNombreTiempo(cancion)}.json`;
    const separador = indice === cancionesDir.length - 1 ? "" : ",\n";
    const cancionObject = `${objectName}: {
  "tittle": ${tittle},
  "timeout": "${0}",
  "dificultad": "${0}",
  "tiemposUrl": "${tiemposUrl}",
  "cancionUrl": "../assets/audio/canciones/${cancion}"
  }${separador}`;
    contenido += cancionObject;
  });
  contenido += "}";
  return contenido;
}

function crearArchivoObjects() {
  cancionesDir.forEach((cancion) => {
    let tiemposUrl = `${carpetasTempos}/${obtenerNombreTiempo(cancion)}.json`;
    fs.appendFileSync(tiemposUrl, "");
  });
  fs.writeFileSync(dirObjectCanciones, crearJsonDeCanciones());
}

crearJsonDeCanciones();
crearArchivoObjects();
