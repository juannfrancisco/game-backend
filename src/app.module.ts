import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MembresiasController } from './membresias/membresias.controller';
import { JuegosController } from './juegos/juegos.controller';
import { UsuariosController } from './usuarios/usuarios.controller';

@Module({
  imports: [],
  controllers: [
    AppController,
    MembresiasController,
    JuegosController,
    UsuariosController,
  ],
  providers: [AppService],
})
export class AppModule {}
