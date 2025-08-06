import { Injectable } from '@nestjs/common';
import { TipoMembresia } from 'src/modelo/tipo-membresia';

@Injectable()
export class MembresiasService {
  membresias: TipoMembresia[] = []; // Array para almacenar las membresías

  constructor() {
    this.inicializarMembresias();
  }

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

  async getTodasLasMembresias(): Promise<TipoMembresia[]> {
    const membresiasList = this.getTodasLasMembresiasBD();
    console.log(membresiasList);
    console.log('Esto se ejecuta fuera del timeout');
    return membresiasList;
  }

  getTodasLasMembresiasBD(): Promise<TipoMembresia[]> {
    return new Promise<TipoMembresia[]>((resolve, reject) => {
      setTimeout(() => {
        console.log('Esto esta dentro del timeout');
        if (this.membresias.length == 0) {
          reject(new Error('no tenemos membresias creadas'));
        }
        resolve(this.membresias);
      }, 15000);
    });
  }
}
