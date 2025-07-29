import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from 'src/app.service';
import { TipoMembresia } from 'src/modelo/tipo-membresia';

@Controller('membresias')
export class MembresiasController {
  constructor(private readonly appService: AppService) {}

  /**
   * Obtener una membresía según su id
   */
  @Get(':id')
  getMembresiaPorId(@Param('id') id: string): TipoMembresia | undefined {
    return this.appService.getMembresiaPorId(Number(id));
  }

  /**
   * Obtener todas las membresías
   */
  @Get()
  getTodasLasMembresias(): TipoMembresia[] {
    return this.appService.getTodasLasMembresias();
  }
}
