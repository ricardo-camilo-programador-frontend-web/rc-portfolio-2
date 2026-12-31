export type ProjectId =
  | 'dia'
  | 'itu-pneus'
  | 'edificio-canada'
  | 'pomodoro-claw'
  | 'tree-ascension'
  | 'savana'
  | 'breath-natural'
  | 'food-hut'
  | 'ambrosia'

/** `work`: feito para um cliente ou produto próprio. `study`: exercício de estudo. */
export type ProjectGroup = 'work' | 'study'

/** A descrição de cada projeto fica nas traduções (`work.projects`), por idioma. */
export interface Project {
  id: ProjectId
  group: ProjectGroup
  title: string
  category: string
  image: string
  tags: Array<string>
  link: string
  year: string
}

export interface FeaturedProject extends Project {
  /** Telas extras, abertas em tamanho completo ao clicar. */
  gallery: Array<string>
}
