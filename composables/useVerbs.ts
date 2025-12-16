import type { Verb } from '~/types/verb'
import verbsData from '~/assets/data/verbs.json'

export function useVerbs() {
  const verbs = ref<Verb[]>(verbsData as Verb[])
  const { isMastered } = useLearningState()

  const getAllVerbs = (): Verb[] => {
    return verbs.value
  }

  const getVerbById = (id: string): Verb | undefined => {
    return verbs.value.find(v => v.id === id)
  }

  const getRandomVerb = (excludeMastered = true): Verb | undefined => {
    const availableVerbs = excludeMastered
      ? verbs.value.filter(v => !isMastered(v.id))
      : verbs.value

    if (availableVerbs.length === 0) {
      return undefined
    }

    const randomIndex = Math.floor(Math.random() * availableVerbs.length)
    return availableVerbs[randomIndex]
  }

  const getAvailableVerbs = (excludeMastered = true): Verb[] => {
    return excludeMastered ? verbs.value.filter(v => !isMastered(v.id)) : verbs.value
  }

  const getTotalCount = computed(() => verbs.value.length)

  return {
    getAllVerbs,
    getVerbById,
    getRandomVerb,
    getAvailableVerbs,
    getTotalCount,
  }
}
