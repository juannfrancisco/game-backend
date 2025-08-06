import { Controller, Get, Param } from '@nestjs/common';
import { TipoMembresia } from 'src/modelo/tipo-membresia';
import { MembresiasService } from './membresias.service';

@Controller('membresias')
export class MembresiasController {
  constructor(private readonly membresiasService: MembresiasService) {}

  /**
   * Obtener una membresía según su id
   */
  @Get(':id')
  getMembresiaPorId(@Param('id') id: string): TipoMembresia | undefined {
    return this.membresiasService.getMembresiaPorId(Number(id));
  }

  /**
   * Obtener todas las membresías
   */
  @Get()
  getTodasLasMembresias(): Promise<TipoMembresia[]> {
    const response = this.membresiasService.getTodasLasMembresias();
    console.log(response);
    return response;
  }
}
