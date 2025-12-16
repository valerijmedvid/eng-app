<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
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
            Flashcards
          </h1>
          <p class="text-gray-600 dark:text-gray-300">
            Click on the card to see the answer. You can flip it anytime.
          </p>
        </header>

        <div
          v-if="!currentVerb"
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
          v-else
          class="flashcards-content"
        >
          <div class="progress-bar mb-6">
            <div class="progress-info">
              <span class="progress-text">
                Remaining: {{ availableCount }} verbs
              </span>
            </div>
          </div>

          <div class="card-container">
            <VerbCard
              :verb="currentVerb"
              :is-flipped="isFlipped"
              @flip="handleFlip"
            />
          </div>

          <div class="controls">
            <button
              class="next-button"
              @click="handleNext"
            >
              Next Verb
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { getRandomVerb, getAvailableVerbs } = useVerbs()

const currentVerb = ref(getRandomVerb(true))
const isFlipped = ref(false)

const availableCount = computed(() => getAvailableVerbs(true).length)

const handleFlip = (flipped: boolean) => {
  isFlipped.value = flipped
}

const handleNext = () => {
  // Otočit kartičku zpět před přechodem na další sloveso
  isFlipped.value = false

  // Počkat na dokončení animace otočení zpět, pak přejít na další sloveso
  setTimeout(() => {
    currentVerb.value = getRandomVerb(true)
  }, 600) // 600ms = délka animace flip (0.6s) + malá rezerva
}

// Resetovat stav při změně slovesa
watch(currentVerb, () => {
  isFlipped.value = false
})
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
    text-white font-semibold rounded-lg transition-colors;
}

.flashcards-content {
  @apply space-y-6;
}

.progress-bar {
  @apply bg-white dark:bg-gray-800 rounded-lg shadow p-4;
}

.progress-info {
  @apply flex justify-between items-center;
}

.progress-text {
  @apply text-sm font-medium text-gray-700 dark:text-gray-300;
}

.card-container {
  @apply flex justify-center;
}

.controls {
  @apply flex justify-center;
}

.next-button {
  @apply px-8 py-3 bg-blue-600 hover:bg-blue-700
    text-white font-semibold rounded-lg transition-colors
    disabled:opacity-50 disabled:cursor-not-allowed
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2;
}
</style>
