import type { Partido } from '../types'

export const partidos: Partido[] = [
  { 
    id: 'AP',
    nombre: 'Acción Popular',
    descripcion: 'Partido político peruano de tendencia democratacristiana y social-conservadora, fundado por Fernando Belaúnde Terry.',
    fundacion: '1956',
    ideologia: 'Centro-derecha, Democratacristianismo',
    liderActual: 'Mesías Guevara',
    propuestas: [
      'Descentralización efectiva del Estado',
      'Promoción de la pequeña y mediana empresa',
      'Inversión en infraestructura vial',
      'Fortalecimiento de la educación pública'
    ]
  },
  {
    id: 'APP',
    nombre: 'Alianza Para el Progreso',
    descripcion: 'Partido político regional que se expandió a nivel nacional, enfocado en el desarrollo regional y la promoción económica.',
    fundacion: '2001',
    ideologia: 'Centro, Progresismo',
    liderActual: 'César Acuña',
    propuestas: [
      'Desarrollo de infraestructura regional',
      'Mejora de la calidad educativa',
      'Apoyo a emprendedores',
      'Modernización del Estado'
    ]
  },
  {
    id: 'FP',
    nombre: 'Fuerza Popular',
    descripcion: 'Partido político de derecha heredero del fujimorismo, enfocado en la seguridad ciudadana y educación.',
    fundacion: '2010',
    ideologia: 'Derecha, Fujimorismo',
    liderActual: 'Keiko Fujimori',
    propuestas: [
      'Fortalecimiento de la seguridad ciudadana',
      'Impulso a la inversión privada',
      'Reforma educativa',
      'Simplificación administrativa'
    ]
  },
  {
    id: 'PM',
    nombre: 'Partido Morado',
    descripcion: 'Partido político de centro enfocado en la lucha anticorrupción, la institucionalidad y el desarrollo sostenible.',
    fundacion: '2017',
    ideologia: 'Centro, Liberalismo social',
    liderActual: 'Flor Pablo',
    propuestas: [
      'Reforma del sistema político',
      'Transformación digital del Estado',
      'Desarrollo sostenible',
      'Fortalecimiento institucional'
    ]
  },
  {
    id: 'PL',
    nombre: 'Perú Libre',
    descripcion: 'Partido político de izquierda que promueve el socialismo democrático y la reivindicación de los sectores populares.',
    fundacion: '2016',
    ideologia: 'Izquierda, Socialismo',
    liderActual: 'Vladimir Cerrón',
    propuestas: [
      'Nueva constitución política',
      'Nacionalización de recursos estratégicos',
      'Reforma agraria',
      'Sistema único de salud'
    ]
  },
  {
    id: 'RP',
    nombre: 'Renovación Popular',
    descripcion: 'Partido político de derecha conservadora enfocado en la familia, la seguridad y los valores tradicionales.',
    fundacion: '2020',
    ideologia: 'Derecha, Conservadurismo',
    liderActual: 'Rafael López Aliaga',
    propuestas: [
      'Fortalecimiento de la familia',
      'Seguridad ciudadana',
      'Promoción de valores',
      'Desarrollo económico'
    ]
  }
]

// Nota: Los datos de candidatos se movieron a `src/data/candidatos.ts`.
// El array original fue eliminado para evitar duplicación.
