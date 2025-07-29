import { Injectable } from '@nestjs/common';
import { TipoMembresia } from './modelo/tipo-membresia';
import { Juego } from './modelo/juego';

@Injectable()
export class AppService {
  membresias: TipoMembresia[] = []; // Array para almacenar las membresías
  juegos: Juego[] = []; // Array para almacenar los juegos

  constructor() {
    this.inicializarMembresias();
    this.inicializarJuegos();
  }

  // -------------------------
  // MEMBRESIAS
  // -------------------------
  inicializarMembresias() {
    this.membresias.push(
      new TipoMembresia(1, 'Básica', 5000, ['10% Descuentos en tienda'], false),
      new TipoMembresia(
        2,
        'Estándar',
        10000,
        ['15% Descuentos en tienda', 'Juegos gratis'],
        true,
      ),
      new TipoMembresia(
        3,
        'Premium',
        15000,
        ['Acceso anticipado', 'Juegos gratis', 'Soporte prioritario'],
        true,
      ),
    );
  }

  getMembresiaPorId(id: number): TipoMembresia {
    const membresia = this.membresias.find((membresia) => membresia.id === id);
    if (!membresia) {
      throw new Error(`Membresía con id ${id} no encontrada`);
    }
    return membresia;
  }

  getTodasLasMembresias(): TipoMembresia[] {
    return this.membresias;
  }

  // -------------------------
  // JUEGOS
  // -------------------------
  inicializarJuegos() {
    this.juegos.push(
      new Juego(
        1,
        'The Legend of Zelda: Tears of the Kingdom',
        'Aventura',
        2023,
        'E10+',
        ['Nintendo Switch'],
        'Nintendo',
        true,
      ),
      new Juego(
        2,
        'Final Fantasy XVI',
        'Rol',
        2023,
        'M',
        ['PlayStation 5', 'PC'],
        'Square Enix',
        false,
      ),
    );
  }

  getJuegoPorId(id: number): Juego {
    const juego = this.juegos.find((juego) => juego.id === id);
    if (!juego) {
      throw new Error(`Juego con id ${id} no encontrado`);
    }
    return juego;
  }

  getTodosLosJuegos(genero: string): Juego[] {
    if (genero) {
      return this.juegos.filter((juego) => juego.genero === genero);
    }
    return this.juegos;
  }

  crearJuego(juego: Juego): Juego {
    juego.id = this.juegos.length + 1;
    this.juegos.push(juego);
    return juego;
  }
}
