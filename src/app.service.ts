import { Injectable } from '@nestjs/common';
import { Juego } from './modelo/juego';
import { Usuario } from './modelo/usuario';
import { PartidaRegistrada } from './modelo/partida-registrada';
import { MembresiasService } from './membresias/membresias.service';
import { CrearPartidaRegistradaDTO } from './modelo/crear-partida-registrada-dto';

@Injectable()
export class AppService {
  juegos: Juego[] = []; // Array para almacenar los juegos
  usuarios: Usuario[] = []; // Array para almacenar los usuarios
  partidasRegistradas: PartidaRegistrada[] = []; // Array para almacenar las partidas registradas

  constructor(private readonly membresiasService: MembresiasService) {
    this.inicializarJuegos();
    this.inicializarUsuarios();
    this.inicializarPartidasRegistradas();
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

  // -------------------------
  // USUARIOS
  // -------------------------

  /**
   * Registrar un nuevo usuario. Validar que no exista un usuario registrado con el mismo correo electrónico o nombre de usuario, si ya existe un usuario devolver un error.
      Obtener un usuario según su id, validar que exista el usuario según su id, si no existe devolver un error.
      Registrar una partida jugada, debe considerar lo siguiente:
      Validar que el juego exista. Si no cumple esta condición, retornar error.
      Validar si el usuario puede jugar el juego según su clasificación por edad y la fecha de nacimiento del usuario. Si no cumple esta condición, retornar error.
      Si los puntos anteriores son correctos, se debe agregar una PartidaRegistrada a la lista de juegosPoseidos del usuario (si aún no lo posee) y registrar la partida con su duración y retorna un OK.
   */

  inicializarUsuarios() {
    this.usuarios.push(
      new Usuario(
        1,
        'juan',
        'juan@example.com',
        new Date('1990-01-01'),
        this.membresiasService.getMembresiaPorId(1),
        [],
        ['Aventura', 'Rol'],
      ),

      new Usuario(
        2,
        'ejemplo',
        'ejemplo@example.com',
        new Date('1990-01-01'),
        this.membresiasService.getMembresiaPorId(1),
        [],
        ['Aventura', 'Rol'],
      ),
      new Usuario(
        3,
        'ejemplo3',
        'ejemplo3@example.com',
        new Date('1990-01-01'),
        this.membresiasService.getMembresiaPorId(1),
        [],
        ['Aventura', 'Rol'],
      ),
    );
  }

  registrarUsuario(usuario: Usuario): Usuario {
    const existeUsuario = this.usuarios.find(
      (u) =>
        u.email === usuario.email || u.nombreUsuario === usuario.nombreUsuario,
    );
    if (existeUsuario) {
      throw new Error(
        'Ya existe un usuario con el mismo correo electrónico o nombre de usuario',
      );
    }
    usuario.id = this.usuarios.length + 1;
    this.usuarios.push(usuario);
    return usuario;
  }

  getUsuarioPorEmail(email: string): Usuario {
    const user = this.encontrarUsuario((usuario: Usuario) => {
      return usuario.email == email;
    });
    if (user) {
      return user;
    } else {
      throw new Error();
    }
  }

  getUsuarioPorId(id: number): Usuario {
    //const usuario = this.usuarios.find((usuario) => usuario.id === id);
    //if (!usuario) {
    //  throw new Error(`Usuario con id ${id} no encontrado`);
    //}
    //return usuario;

    const user = this.encontrarUsuario((usuario: Usuario) => {
      return usuario.id === id;
    });
    if (user) {
      return user;
    } else {
      throw new Error();
    }
  }

  encontrarUsuario(funcionEncontrar: (usuario: Usuario) => boolean,): Usuario | undefined {
    for (let i = 0; i < this.usuarios.length; i++) {
      const elemento: Usuario = this.usuarios[i];
      const resultado = funcionEncontrar(elemento);
      if (resultado) {
        return elemento;
      }
    }
    return undefined;
  }

  registrarPartida(
    idUsuario: number,
    partida: CrearPartidaRegistradaDTO,
  ): PartidaRegistrada {
    const usuario = this.getUsuarioPorId(idUsuario);
    const juego = this.getJuegoPorId(partida.juegoId);

    // Validar clasificación por edad
    const edadUsuario =
      new Date().getFullYear() - usuario.fechaNacimiento.getFullYear();
    if (edadUsuario < this.obtenerEdadMinima(juego.clasificacionEdad)) {
      throw new Error(
        'El usuario no cumple con la clasificación por edad del juego',
      );
    }

    // Registrar partida
    const idPartida = this.partidasRegistradas.length + 1;

    const partidaRegistrada = new PartidaRegistrada(
      idPartida,
      juego,
      new Date(),
      partida.duracionMinutos,
    );
    this.partidasRegistradas.push(partidaRegistrada);

    // Agregar el juego a la lista de juegos del usuario si no lo posee
    if (!usuario.juegos.some((j) => j.id === juego.id)) {
      usuario.juegos.push(juego);
    }

    return partidaRegistrada;
  }

  obtenerEdadMinima(clasificacion: string): number {
    switch (clasificacion) {
      case 'E':
        return 0; // Everyone
      case 'E10+':
        return 10; // Everyone 10+
      case 'T':
        return 13; // Teen
      case 'M':
        return 17; // Mature
      default:
        throw new Error(`Clasificación por edad desconocida: ${clasificacion}`);
    }
  }

  inicializarPartidasRegistradas() {
    this.partidasRegistradas.push(
      new PartidaRegistrada(1, this.juegos[0], new Date(), 120),
      new PartidaRegistrada(2, this.juegos[1], new Date(), 90),
    );

    this.usuarios[0].juegos.push(this.juegos[0], this.juegos[1]);
    this.usuarios[0].partidasJugadas.push(
      this.partidasRegistradas[0],
      this.partidasRegistradas[1],
    );
  }

  getPartidasRegistradasPorUsuario(idUsuario: number): PartidaRegistrada[] {
    const usuario = this.getUsuarioPorId(idUsuario);
    return usuario.partidasJugadas;
  }
}
