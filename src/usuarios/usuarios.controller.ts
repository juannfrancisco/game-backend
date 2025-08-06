import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AppService } from 'src/app.service';
import { CrearPartidaRegistradaDTO } from 'src/modelo/crear-partida-registrada-dto';
import { PartidaRegistrada } from 'src/modelo/partida-registrada';
import { Usuario } from 'src/modelo/usuario';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly appService: AppService) {}

  /// Registrar un nuevo usuario
  @Post()
  registrarUsuario(@Body() usuario: Usuario): Usuario {
    return this.appService.registrarUsuario(usuario);
  }

  // Obtener un usuario según su id
  @Get(':id')
  getUsuarioPorId(@Param('id') id: string): Usuario {
    return this.appService.getUsuarioPorId(Number(id));
  }

  // Registrar una partida jugada
  @Post(':id/partidas')
  registrarPartida(
    @Param('id') id: string,
    @Body() partida: CrearPartidaRegistradaDTO,
  ): PartidaRegistrada {
    return this.appService.registrarPartida(Number(id), partida);
  }

  @Get(':id/partidas')
  getPartidasPorUsuario(@Param('id') id: string): PartidaRegistrada[] {
    return this.appService.getPartidasRegistradasPorUsuario(Number(id));
  }
}
