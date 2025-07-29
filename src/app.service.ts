import { Injectable } from '@nestjs/common';
import { TipoMembresia } from './modelo/tipo-membresia';

@Injectable()
export class AppService {
  membresias: TipoMembresia[] = []; // Array para almacenar las membresías

  constructor() {
    this.inicializarMembresias();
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
  // MEMBRESIAS
  // -------------------------
}
