/**
 * id: identificador numérico único, generado automáticamente (Incremental, debe comenzar en 1)
nombreUsuario: nombre de usuario único
email: correo electrónico del usuario, único
fechaNacimiento: fecha de nacimiento del usuario (para calcular la edad)
contrasena: contraseña del usuario
tipoMembresia: TipoMembresia (tipo de membresía actual del usuario)
juegos: lista de juegos que el usuario posee
generosPreferidos: Lista de los géneros de videojuegos preferidos del usuario

 */

import { Juego } from './juego';
import { TipoMembresia } from './tipo-membresia';

export class Usuario {
  id: number;
  nombreUsuario: string;
  email: string;
  fechaNacimiento: Date;
  contrasena: string;
  tipoMembresia: TipoMembresia;
  juegos: Juego[]; // Lista de juegos que el usuario posee
  generosPreferidos: string[]; // Lista de géneros preferidos

  constructor(
    id: number,
    nombreUsuario: string,
    email: string,
    fechaNacimiento: Date,
    contrasena: string,
    tipoMembresia: TipoMembresia,
    juegos: Juego[],
    generosPreferidos: string[],
  ) {
    this.id = id;
    this.nombreUsuario = nombreUsuario;
    this.email = email;
    this.fechaNacimiento = fechaNacimiento;
    this.contrasena = contrasena;
    this.tipoMembresia = tipoMembresia;
    this.juegos = juegos;
    this.generosPreferidos = generosPreferidos;
  }
}
