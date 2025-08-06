export class CrearPartidaRegistradaDTO {
  juegoId: number; // ID del juego al que se jug
  duracionMinutos: number; // Duración de la partida en minutos

  constructor(juegoId: number, duracionMinutos: number) {
    this.juegoId = juegoId;
    this.duracionMinutos = duracionMinutos;
  }
}
