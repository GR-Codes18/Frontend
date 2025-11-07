import type { Candidato } from '../types';

export const candidatos: Candidato[] = [
  // PRESIDENTE
  {
    id: 'pres1',
    nombre: 'Carlos Mendoza Vargas',
    partido: 'Acción Popular',
    partidoSiglas: 'AP',
    categoria: 'presidente',
    edad: '58 años',
    profesion: 'Economista',
    experiencia: 'Ex Ministro de Economía, 15 años en gestión pública',
    propuestas: [
      'Reactivación económica post-pandemia.',
      'Inversión en infraestructura vial.',
      'Descentralización efectiva.'
    ]
  },
  {
    id: 'pres2',
    nombre: 'María Soledad Ramos',
    partido: 'Partido Morado',
    partidoSiglas: 'PM',
    categoria: 'presidente',
    edad: '52 años',
    profesion: 'Abogada',
    experiencia: 'Congresista por 2 periodos, especialista anticorrupción',
    propuestas: [
      'Lucha frontal contra la corrupción.',
      'Reforma del sistema judicial.',
      'Transparencia total en el Estado.'
    ]
  },
  {
    id: 'pres3',
    nombre: 'Roberto Silva Pacheco',
    partido: 'Alianza Para el Progreso',
    partidoSiglas: 'APP',
    categoria: 'presidente',
    edad: '61 años',
    profesion: 'Ingeniero Civil',
    experiencia: 'Gobernador Regional por 8 años, empresario.',
    propuestas: [
      'Desarrollo regional equilibrado.',
      'Educación de calidad.',
      'Promoción del emprendimiento.'
    ]
  },
  // ALCALDE
  {
    id: 'alc1',
    nombre: 'Jorge Luis Fernández',
    partido: 'Renovación Popular',
    partidoSiglas: 'RP',
    categoria: 'alcalde',
    edad: '49 años',
    profesion: 'Administrador',
    experiencia: 'Regidor por 2 periodos, empresario local',
    propuestas: [
      'Seguridad ciudadana 24/7.',
      'Modernización del transporte público.',
      'Espacios verdes en todos los distritos.'
    ]
  },
  {
    id: 'alc2',
    nombre: 'Patricia Gómez Torres',
    partido: 'Partido Morado',
    partidoSiglas: 'PM',
    categoria: 'alcalde',
    edad: '45 años',
    profesion: 'Arquitecta',
    experiencia: 'Gerente de Desarrollo Urbano, especialista en planificación',
    propuestas: [
      'Lima sostenible.',
      'Recuperación de espacios públicos.',
      'Gestión eficiente de residuos.'
    ]
  },
  {
    id: 'alc3',
    nombre: 'Manuel Castro Díaz',
    partido: 'Acción Popular',
    partidoSiglas: 'AP',
    categoria: 'alcalde',
    edad: '55 años',
    profesion: 'Ingeniero Industrial',
    experiencia: 'Alcalde distrital previo, gestor social',
    propuestas: [
      'Obras de infraestructura vial.',
      'Apoyo a PYMES locales.',
      'Programas sociales para adultos mayores.'
    ]
  },
  // CONGRESISTA
  {
    id: 'cong1',
    nombre: 'Andrea Velázquez Mora',
    partido: 'Fuerza Popular',
    partidoSiglas: 'FP',
    categoria: 'congresista',
    edad: '42 años',
    profesion: 'Abogada',
    experiencia: 'Asesora parlamentaria, especialista en derecho constitucional',
    propuestas: [
      'Reforma laboral.',
      'Protección a la familia.',
      'Seguridad jurídica para inversiones.'
    ]
  },
  {
    id: 'cong2',
    nombre: 'Luis Alberto Paredes',
    partido: 'Perú Libre',
    partidoSiglas: 'PL',
    categoria: 'congresista',
    edad: '51 años',
    profesion: 'Profesor',
    experiencia: 'Líder sindical, activista social',
    propuestas: [
      'Educación gratuita y de calidad.',
      'Derechos laborales dignos.',
      'Justicia social.'
    ]
  },
  {
    id: 'cong3',
    nombre: 'Carmen Rosa Huamán',
    partido: 'Alianza Para el Progreso',
    partidoSiglas: 'APP',
    categoria: 'congresista',
    edad: '38 años',
    profesion: 'Economista',
    experiencia: 'Consultora internacional, investigadora',
    propuestas: [
      'Modernización del Estado.',
      'Digitalización de servicios públicos.',
      'Apoyo a la innovación.'
    ]
  },
  {
    id: 'cong4',
    nombre: 'Ricardo Montes Chávez',
    partido: 'Partido Morado',
    partidoSiglas: 'PM',
    categoria: 'congresista',
    edad: '47 años',
    profesion: 'Médico',
    experiencia: 'Director de hospital público, gestor de salud',
    propuestas: [
      'Reforma del sistema de salud.',
      'Medicina preventiva universal.',
      'Presupuesto digno para salud.'
    ]
  }
];
