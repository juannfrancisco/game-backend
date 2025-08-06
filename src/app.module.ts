import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { MembresiasController } from './membresias/membresias.controller';
import { JuegosController } from './juegos/juegos.controller';
import { UsuariosController } from './usuarios/usuarios.controller';
import { MembresiasService } from './membresias/membresias.service';
import { PersonasService } from './personas/personas.service';

@Module({
  imports: [],
  controllers: [MembresiasController, JuegosController, UsuariosController],
  providers: [AppService, MembresiasService, PersonasService],
})
export class AppModule {}
