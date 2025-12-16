<template>
  <div
    class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800"
  >
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <header class="mb-8">
          <NuxtLink
            to="/irregular-verbs"
            class="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-4"
          >
            ← Back to Irregular Verbs
          </NuxtLink>
          <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Quiz
          </h1>
          <p class="text-gray-600 dark:text-gray-300">
            Write all verb forms
          </p>
        </header>

        <div
          v-if="!currentVerb && !hasMoreVerbs"
          class="empty-state"
        >
          <div class="empty-icon">
            🎉
          </div>
          <h2 class="empty-title">
            All verbs are mastered!
          </h2>
          <p class="empty-description">
            Congratulations! You've mastered all irregular verbs.
          </p>
          <NuxtLink
            to="/irregular-verbs"
            class="empty-button"
          >
            Back to Irregular Verbs
          </NuxtLink>
        </div>

        <div
          v-else-if="currentVerb"
          class="quiz-content"
        >
          <div class="stats-card mb-6">
            <div class="stats-grid">
              <div class="stat-item">
                <div class="stat-value">
                  {{ progress.answered }}
                </div>
                <div class="stat-label">
                  Answered
                </div>
              </div>
              <div class="stat-item">
                <div class="stat-value text-green-600 dark:text-green-400">
                  {{ progress.correct }}
                </div>
                <div class="stat-label">
                  Correct
                </div>
              </div>
              <div class="stat-item">
                <div class="stat-value">
                  {{ Math.round(progress.accuracy) }}%
                </div>
                <div class="stat-label">
                  Accuracy
                </div>
              </div>
              <ClientOnly>
                <div class="stat-item">
                  <div class="stat-value text-blue-600 dark:text-blue-400">
                    {{ masteredCount }} / {{ totalVerbs }}
                  </div>
                  <div class="stat-label">
                    Mastered
                  </div>
                </div>
              </ClientOnly>
            </div>
          </div>

          <div class="quiz-form-container">
            <QuizForm
              :verb="currentVerb"
              :on-submit="handleSubmit"
              @next="handleNext"
            />
          </div>
        </div>

        <div
          v-else
          class="empty-state"
        >
          <div class="empty-icon">
            🚀
          </div>
          <h2 class="empty-title">
            Start Quiz
          </h2>
          <p class="empty-description">
            Click the button below to start practicing verbs.
          </p>
          <button
            class="empty-button"
            @click="startQuiz"
          >
            Start Quiz
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const {
  currentVerb,
  startQuiz: startQuizComposable,
  checkAnswer,
  nextVerb,
  getProgress,
  hasMoreVerbs,
} = useQuiz()

const { getTotalCount } = useVerbs()
const { getMasteredCount } = useLearningState()

const progress = computed(() => getProgress())
const totalVerbs = getTotalCount
const masteredCount = getMasteredCount

const handleSubmit = (answers: {
  infinitive: string
  pastSimple: string
  pastParticiple: string
}) => {
  const result = checkAnswer(answers)

  // Pokud je odpověď správná, automaticky přejít na další sloveso po krátké pauze
  if (result.isCorrect && hasMoreVerbs.value) {
    setTimeout(() => {
      nextVerb()
    }, 2000)
  }

  return result
}

const startQuiz = () => {
  startQuizComposable()
}

const handleNext = () => {
  nextVerb()
}
</script>

<style scoped>
.empty-state {
  @apply text-center py-16 bg-white dark:bg-gray-800 rounded-2xl shadow-lg;
}

.empty-icon {
  @apply text-8xl mb-6;
}

.empty-title {
  @apply text-3xl font-bold text-gray-900 dark:text-white mb-4;
}

.empty-description {
  @apply text-lg text-gray-600 dark:text-gray-300 mb-8;
}

.empty-button {
  @apply inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700
    text-white font-semibold rounded-lg transition-colors
    cursor-pointer;
}

.quiz-content {
  @apply space-y-6;
}

.stats-card {
  @apply bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6;
}

.stats-grid {
  @apply grid grid-cols-2 md:grid-cols-4 gap-6;
}

.stat-item {
  @apply text-center;
}

.stat-value {
  @apply text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2;
}

.stat-label {
  @apply text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wide;
}

.quiz-form-container {
  @apply bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6;
}
</style>
