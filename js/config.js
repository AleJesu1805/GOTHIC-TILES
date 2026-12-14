export const FPS = 60;
export const FRAME_DURATION = 1000 / FPS;
export const TILE_FALL_DURATION = 1000;

let colors = ["#938b8b", "#740d0d"];
export const TILE_COLORS = [colors[0], colors[1], colors[0], colors[1]];
export const TILE_OFFSETS = [-2, -1, 0, 1];
export const TILE_KEYS = ["a", "s", "d", "f"];

export const dificultades = {
  0: { nombre: "Preescolar", color: "#098d2e" },
  1: { nombre: "Sencillito", color: "#1c5c98" },
  2: { nombre: "Mas o menos", color: "#947900" },
  3: { nombre: "Arrecho", color: "#ed5a00" },
  4: { nombre: "VERGATARIO", color: "#f0002d" },
  5: { nombre: "INCOMPLETO", color: "#a50073" },
};

export const canvas = document.getElementById("game-canvas");
export const startButton = document.getElementById("start-button");
export const restartButton = document.getElementById("restart-button");
export const homeButtons = document.querySelectorAll(".home-button");
export const pauseButton = document.getElementById("pause-button");
export const pauseScreen = document.getElementById("pause-screen");
export const resumeButton = document.getElementById("resume-button");
export const welcomeScreen = document.getElementById("welcome-screen");
export const finalScreen = document.getElementById("final-screen");
export const finalTime = document.getElementById("final-time");
export const finalScore = document.getElementById("final-score");

import cancionesObject from "./cancionesObject.json" with { type: "json" };

export const level = {
  Prueba: {
    tittle: "Nivel de prueba",
    timeout: 0,
    dificultad: dificultades[0].nombre,
    tiemposUrl: new URL("./tempos/MORTALKUMBIA.json", import.meta.url).href,
    cancionUrl: new URL(
      "../assets/audio/canciones/aLee DJ - MORTAL KUMBIA.mp3",
      import.meta.url,
    ).href,
  },
  ...Object.fromEntries(
    Object.entries(cancionesObject).map(([levelId, levelData]) => [
      levelId,
      {
        tittle: levelData.tittle,
        timeout: Number(levelData.timeout),
        dificultad:
          dificultades[Number(levelData.dificultad)]?.nombre ??
          dificultades[0].nombre,
        tiemposUrl: new URL(
          levelData.tiemposUrl.replace(/^js\//, ""),
          import.meta.url,
        ).href,
        cancionUrl: new URL(levelData.cancionUrl, import.meta.url).href,
      },
    ]),
  ),
};
