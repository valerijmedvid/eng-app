<template>
  <div
    class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800"
  >
    <div class="container mx-auto px-4 py-16">
      <div class="max-w-4xl mx-auto">
        <header class="text-center mb-12">
          <NuxtLink
            to="/"
            class="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-4"
          >
            ← Back to home
          </NuxtLink>
          <h1 class="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Irregular Verbs
          </h1>
        </header>

        <div class="stats-card mb-12">
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-value">
                {{ totalVerbs }}
              </div>
              <div class="stat-label">
                Total Verbs
              </div>
            </div>
            <ClientOnly>
              <template #default>
                <div class="stat-item">
                  <div class="stat-value">
                    {{ masteredCount }}
                  </div>
                  <div class="stat-label">
                    Mastered
                  </div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">
                    {{ remainingCount }}
                  </div>
                  <div class="stat-label">
                    Remaining
                  </div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">
                    {{ progressPercentage }}%
                  </div>
                  <div class="stat-label">
                    Progress
                  </div>
                </div>
              </template>
              <template #fallback>
                <div class="stat-item">
                  <div class="stat-value">
                    0
                  </div>
                  <div class="stat-label">
                    Mastered
                  </div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">
                    {{ totalVerbs }}
                  </div>
                  <div class="stat-label">
                    Remaining
                  </div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">
                    0%
                  </div>
                  <div class="stat-label">
                    Progress
                  </div>
                </div>
              </template>
            </ClientOnly>
          </div>
        </div>

        <div class="modes-grid">
          <NuxtLink
            to="/irregular-verbs/flashcards"
            class="mode-card mode-card-flashcards"
          >
            <div class="mode-icon">
              🃏
            </div>
            <h2 class="mode-title">
              Flashcards
            </h2>
            <p class="mode-description">
              Learn with interactive cards. Click on the card to see the answer.
            </p>
          </NuxtLink>

          <NuxtLink
            to="/irregular-verbs/quiz"
            class="mode-card mode-card-quiz"
          >
            <div class="mode-icon">
              ✍️
            </div>
            <h2 class="mode-title">
              Quiz
            </h2>
            <p class="mode-description">
              Test your knowledge by writing all verb forms. Correct answers are automatically marked
              as mastered.
            </p>
          </NuxtLink>
        </div>

        <ClientOnly>
          <div
            v-if="masteredCount > 0"
            class="mt-8 text-center"
          >
            <button
              class="reset-button"
              @click="handleReset"
            >
              Reset Progress
            </button>
          </div>
        </ClientOnly>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { getTotalCount } = useVerbs()
const { getMasteredCount, resetProgress } = useLearningState()

const totalVerbs = getTotalCount
const masteredCount = getMasteredCount
const remainingCount = computed(() => totalVerbs.value - masteredCount.value)
const progressPercentage = computed(() => {
  if (totalVerbs.value === 0) return 0
  return Math.round((masteredCount.value / totalVerbs.value) * 100)
})

const handleReset = () => {
  if (confirm('Are you sure you want to reset your progress? This action cannot be undone.')) {
    resetProgress()
  }
}
</script>

<style scoped>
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

.modes-grid {
  @apply grid md:grid-cols-2 gap-6;
}

.mode-card {
  @apply bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8
    transition-all duration-300 hover:shadow-xl hover:scale-105
    cursor-pointer block;
}

.mode-card-flashcards {
  @apply hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50
    dark:hover:from-purple-900/20 dark:hover:to-pink-900/20;
}

.mode-card-quiz {
  @apply hover:bg-gradient-to-br hover:from-blue-50 hover:to-cyan-50
    dark:hover:from-blue-900/20 dark:hover:to-cyan-900/20;
}

.mode-icon {
  @apply text-6xl mb-4;
}

.mode-title {
  @apply text-2xl font-bold text-gray-900 dark:text-white mb-3;
}

.mode-description {
  @apply text-gray-600 dark:text-gray-300 leading-relaxed;
}

.reset-button {
  @apply px-6 py-2 bg-red-500 hover:bg-red-600 text-white
    font-semibold rounded-lg transition-colors
    focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2;
}
</style>
