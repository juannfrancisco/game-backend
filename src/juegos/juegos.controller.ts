import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AppService } from 'src/app.service';
import { Juego } from 'src/modelo/juego';

@Controller('juegos')
export class JuegosController {
  constructor(private readonly appService: AppService) {}

  /**
   * Obtener un juego según su id
   */
  @Get(':id')
  getJuegoPorId(@Param('id') id: string): Juego {
    return this.appService.getJuegoPorId(Number(id));
  }

  /**
   * Obtener todos los juegos
   */
  @Get()
  getTodosLosJuegos(@Query('genero') genero: string): Juego[] {
    return this.appService.getTodosLosJuegos(genero);
  }

  //Crear un nuevo juego
  @Post()
  crearJuego(@Body() juego: Juego): Juego {
    return this.appService.crearJuego(juego);
  }
}
