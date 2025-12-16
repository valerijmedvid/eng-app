import type { Ref } from 'vue'

export interface LearningStateStorage {
  getMasteredVerbs(): Set<string>
  markAsMastered(verbId: string): void
  isMastered(verbId: string): boolean
  resetProgress(): void
}

class LocalStorageLearningState implements LearningStateStorage {
  private readonly STORAGE_KEY = 'english-learning:mastered-verbs'

  getMasteredVerbs(): Set<string> {
    if (typeof window === 'undefined') {
      return new Set()
    }

    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      if (!stored) {
        return new Set()
      }
      const verbs = JSON.parse(stored) as string[]
      return new Set(verbs)
    }
    catch {
      return new Set()
    }
  }

  markAsMastered(verbId: string): void {
    if (typeof window === 'undefined') {
      return
    }

    const mastered = this.getMasteredVerbs()
    mastered.add(verbId)
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(Array.from(mastered)))
  }

  isMastered(verbId: string): boolean {
    return this.getMasteredVerbs().has(verbId)
  }

  resetProgress(): void {
    if (typeof window === 'undefined') {
      return
    }

    localStorage.removeItem(this.STORAGE_KEY)
  }
}

export function useLearningState(storage?: LearningStateStorage) {
  const storageImpl = storage || new LocalStorageLearningState()

  // Use useState for SSR-safe state management
  const masteredVerbs = useState<Set<string>>('mastered-verbs', () => {
    if (import.meta.client) {
      return storageImpl.getMasteredVerbs()
    }
    return new Set()
  })

  // Sync with localStorage on client mount
  onMounted(() => {
    masteredVerbs.value = storageImpl.getMasteredVerbs()
  })

  const markAsMastered = (verbId: string) => {
    storageImpl.markAsMastered(verbId)
    masteredVerbs.value = storageImpl.getMasteredVerbs()
  }

  const isMastered = (verbId: string): boolean => {
    if (import.meta.client) {
      return storageImpl.isMastered(verbId)
    }
    return masteredVerbs.value.has(verbId)
  }

  const resetProgress = () => {
    storageImpl.resetProgress()
    masteredVerbs.value = new Set()
  }

  const getMasteredCount = computed(() => masteredVerbs.value.size)

  return {
    masteredVerbs: readonly(masteredVerbs) as Ref<Readonly<Set<string>>>,
    markAsMastered,
    isMastered,
    resetProgress,
    getMasteredCount,
  }
}
