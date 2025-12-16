export interface VerbForm {
  infinitive: string
  pastSimple: readonly string[]
  pastParticiple: readonly string[]
  translation: string
}

export interface Verb extends VerbForm {
  id: string // normalizovaný infinitiv jako ID
}
