/**
 * id: identificador numérico único del juego, generado automáticamente (Incremental, debe comenzar en 1)
titulo: título del juego, obligatorio
genero: género del juego (Acción, Aventura, Rol, Estrategia, Deportes, Simulación, Indie)
anioLanzamiento: año de lanzamiento del juego, ej. 2024
clasificacionEdad: clasificación por edad del juego (Puede ser E: Everyone, E10+: Everyone 10+, T: Teen, M: Mature)
plataformas: lista de plataformas disponibles para el juego (ej. "PC", "PlayStation", "Xbox", "Nintendo Switch")
desarrolladora: nombre de la empresa desarrolladora del juego
multijugador: flag para indicar si el juego tiene modo multijugador
 */

export class Juego {
  id: number;
  titulo: string;
  genero: string;
  anioLanzamiento: number;
  clasificacionEdad: string;
  plataformas: string[];
  desarrolladora: string;
  multijugador: boolean;
  // Constructor para inicializar un nuevo juego
  constructor(
    id: number,
    titulo: string,
    genero: string,
    anioLanzamiento: number,
    clasificacionEdad: string,
    plataformas: string[],
    desarrolladora: string,
    multijugador: boolean,
  ) {
    this.id = id;
    this.titulo = titulo;
    this.genero = genero;
    this.anioLanzamiento = anioLanzamiento;
    this.clasificacionEdad = clasificacionEdad;
    this.plataformas = plataformas;
    this.desarrolladora = desarrolladora;
    this.multijugador = multijugador;
  }
}
