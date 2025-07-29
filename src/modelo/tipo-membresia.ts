/**
 * id: identificador numérico único.
nombre: nombre del tipo de membresía
precioMensual: precio mensual de la membresía
beneficios: lista de beneficios incluidos en la membresía (ej. "Acceso anticipado", "Descuentos", "Juegos gratis")
onlineMultiplayer: flag para indicar si incluye acceso a multijugador online.

 */

export class TipoMembresia {
  id: number;
  nombre: string;
  precioMensual: number;
  beneficios: string[];
  onlineMultiplayer: boolean;

  constructor(
    id: number,
    nombre: string,
    precioMensual: number,
    beneficios: string[],
    onlineMultiplayer: boolean,
  ) {
    this.id = id;
    this.nombre = nombre;
    this.precioMensual = precioMensual;
    this.beneficios = beneficios;
    this.onlineMultiplayer = onlineMultiplayer;
  }
}
