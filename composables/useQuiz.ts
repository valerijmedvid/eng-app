import type { Verb } from '~/types/verb'

export interface QuizAnswer {
  infinitive: string
  pastSimple: string
  pastParticiple: string
}

export interface QuizResult {
  isCorrect: boolean
  correctAnswers: {
    infinitive: string
    pastSimple: readonly string[]
    pastParticiple: readonly string[]
  }
  userAnswers: QuizAnswer
}

function normalizeAnswer(answer: string): string {
  return answer.trim().toLowerCase()
}

function isAnswerCorrect(userAnswer: string, correctAnswers: readonly string[]): boolean {
  const normalized = normalizeAnswer(userAnswer)
  return correctAnswers.some(correct => normalizeAnswer(correct) === normalized)
}

export function useQuiz() {
  const currentVerb = ref<Verb | undefined>()
  const { getRandomVerb } = useVerbs()
  const { markAsMastered, masteredVerbs } = useLearningState()
  const answeredCount = ref(0)
  const correctCount = ref(0)

  const startQuiz = () => {
    currentVerb.value = getRandomVerb(true)
    answeredCount.value = 0
    correctCount.value = 0
  }

  const checkAnswer = (answer: QuizAnswer): QuizResult => {
    if (!currentVerb.value) {
      throw new Error('No current verb')
    }

    const verb = currentVerb.value
    const infinitiveCorrect = isAnswerCorrect(answer.infinitive, [verb.infinitive])
    const pastSimpleCorrect = isAnswerCorrect(answer.pastSimple, verb.pastSimple)
    const pastParticipleCorrect = isAnswerCorrect(answer.pastParticiple, verb.pastParticiple)

    const isCorrect = infinitiveCorrect && pastSimpleCorrect && pastParticipleCorrect

    answeredCount.value++

    if (isCorrect) {
      correctCount.value++
      markAsMastered(verb.id)
    }

    return {
      isCorrect,
      correctAnswers: {
        infinitive: verb.infinitive,
        pastSimple: verb.pastSimple,
        pastParticiple: verb.pastParticiple,
      },
      userAnswers: answer,
    }
  }

  const nextVerb = () => {
    currentVerb.value = getRandomVerb(true)
  }

  const getProgress = () => {
    return {
      answered: answeredCount.value,
      correct: correctCount.value,
      accuracy: answeredCount.value > 0 ? (correctCount.value / answeredCount.value) * 100 : 0,
    }
  }

  const hasMoreVerbs = computed(() => {
    // Watch masteredVerbs to trigger recomputation
    void masteredVerbs.value
    return getRandomVerb(true) !== undefined
  })

  return {
    currentVerb: readonly(currentVerb),
    startQuiz,
    checkAnswer,
    nextVerb,
    getProgress,
    hasMoreVerbs,
  }
}
