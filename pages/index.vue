<template>
  <div
    class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800"
  >
    <div class="container mx-auto px-4 py-16">
      <div class="max-w-4xl mx-auto">
        <header class="text-center mb-12">
          <h1 class="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            English Learning
          </h1>
          <p class="text-xl text-gray-600 dark:text-gray-300">
            Choose a category to start learning
          </p>
        </header>

        <div class="categories-grid">
          <NuxtLink
            to="/irregular-verbs"
            class="category-card"
          >
            <div class="category-icon">
              📚
            </div>
            <h2 class="category-title">
              Irregular Verbs
            </h2>
            <p class="category-description">
              Learn and practice irregular English verbs with flashcards and quizzes.
            </p>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.categories-grid {
  @apply grid md:grid-cols-2 lg:grid-cols-3 gap-6;
}

.category-card {
  @apply bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8
    transition-all duration-300 hover:shadow-xl hover:scale-105
    cursor-pointer block text-center;
}

.category-icon {
  @apply text-6xl mb-4;
}

.category-title {
  @apply text-2xl font-bold text-gray-900 dark:text-white mb-3;
}

.category-description {
  @apply text-gray-600 dark:text-gray-300 leading-relaxed;
}
</style>
