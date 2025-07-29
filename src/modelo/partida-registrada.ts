/**
 * PartidaRegistrada
id: identificador numérico único, generado automáticamente (Incremental, debe comenzar en 1)
juego: juego al que se jugó
fecha: fecha de la partida registrada
duracionMinutos: duración de la partida en minutos

 */

export class PartidaRegistrada {
  id: number;
  juego: number; // ID del juego al que se jugó
  fecha: Date; // Fecha de la partida registrada
  duracionMinutos: number; // Duración de la partida en minutos

  constructor(id: number, juego: number, fecha: Date, duracionMinutos: number) {
    this.id = id;
    this.juego = juego;
    this.fecha = fecha;
    this.duracionMinutos = duracionMinutos;
  }
}
