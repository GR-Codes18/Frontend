export type Categoria = 'presidente' | 'alcalde' | 'congresista'

export interface Partido {
  id: string
  nombre: string
  descripcion: string
  fundacion: string
  ideologia: string
  liderActual: string
  propuestas: string[]
}

export interface Candidato {
  id: string;
  nombre: string;
  partido: string;
  partidoSiglas: string;
  categoria: Categoria;
  edad: string;
  profesion: string;
  experiencia: string;
  propuestas: string[];
}

export interface Usuario {
  dni: string
  nombre: string
}

export interface Voto {
  usuarioHash?: string
  elecciones: Partial<Record<Categoria, string>>
  timestamp: string
}
