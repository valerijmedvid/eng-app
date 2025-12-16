<template>
  <form
    class="quiz-form"
    @submit.prevent="handleSubmit"
  >
    <div class="quiz-translation">
      <p class="text-lg font-semibold text-gray-700 dark:text-gray-300">
        {{ verb.translation }}
      </p>
    </div>

    <div class="quiz-inputs">
      <div class="input-group">
        <label
          for="infinitive"
          class="input-label"
        >
          Infinitive
        </label>
        <input
          id="infinitive"
          v-model="answers.infinitive"
          type="text"
          class="quiz-input"
          :class="{
            'input-correct': showResults && result?.isCorrect,
            'input-incorrect': showResults && !result?.isCorrect,
          }"
          placeholder="e.g. be"
          autocomplete="off"
        >
        <div
          v-if="showResults && result"
          class="input-feedback"
        >
          <span
            v-if="!isInfinitiveCorrect"
            class="text-red-600 dark:text-red-400"
          >
            Correct: {{ result.correctAnswers.infinitive }}
          </span>
          <span
            v-else
            class="text-green-600 dark:text-green-400"
          >✓</span>
        </div>
      </div>

      <div class="input-group">
        <label
          for="past-simple"
          class="input-label"
        >
          Past Simple
        </label>
        <input
          id="past-simple"
          v-model="answers.pastSimple"
          type="text"
          class="quiz-input"
          :class="{
            'input-correct': showResults && result?.isCorrect,
            'input-incorrect': showResults && !result?.isCorrect,
          }"
          placeholder="e.g. was, were"
          autocomplete="off"
        >
        <div
          v-if="showResults && result"
          class="input-feedback"
        >
          <span
            v-if="!isPastSimpleCorrect"
            class="text-red-600 dark:text-red-400"
          >
            Correct: {{ result.correctAnswers.pastSimple.join(', ') }}
          </span>
          <span
            v-else
            class="text-green-600 dark:text-green-400"
          >✓</span>
        </div>
      </div>

      <div class="input-group">
        <label
          for="past-participle"
          class="input-label"
        >
          Past Participle
        </label>
        <input
          id="past-participle"
          v-model="answers.pastParticiple"
          type="text"
          class="quiz-input"
          :class="{
            'input-correct': showResults && result?.isCorrect,
            'input-incorrect': showResults && !result?.isCorrect,
          }"
          placeholder="e.g. been"
          autocomplete="off"
        >
        <div
          v-if="showResults && result"
          class="input-feedback"
        >
          <span
            v-if="!isPastParticipleCorrect"
            class="text-red-600 dark:text-red-400"
          >
            Correct: {{ result.correctAnswers.pastParticiple.join(', ') }}
          </span>
          <span
            v-else
            class="text-green-600 dark:text-green-400"
          >✓</span>
        </div>
      </div>
    </div>

    <div
      v-if="showResults && result"
      class="quiz-result"
    >
      <div
        v-if="result.isCorrect"
        class="result-message result-success"
      >
        ✓ Correct! The verb has been marked as mastered.
      </div>
      <div
        v-else
        class="result-message result-error"
      >
        ✗ Some answers are incorrect. Try again!
      </div>
    </div>

    <div
      v-if="!showResults"
      class="quiz-actions"
    >
      <button
        type="button"
        class="quiz-show-answer"
        @click="handleShowAnswer"
      >
        I don't know
      </button>
      <button
        type="submit"
        class="quiz-submit"
        :disabled="!canSubmit"
      >
        Check
      </button>
    </div>
    <div
      v-else-if="showResults && result && !result.isCorrect"
      class="quiz-actions"
    >
      <button
        type="button"
        class="quiz-submit"
        @click="handleNextAfterShow"
      >
        Next Verb
      </button>
    </div>
    <div
      v-else
      class="quiz-auto-next"
    >
      <p class="text-green-600 dark:text-green-400 font-medium">
        ✓ Correct! Moving to next verb...
      </p>
    </div>
  </form>
</template>

<script setup lang="ts">
import type { Verb } from '~/types/verb'
import type { QuizResult } from '~/composables/useQuiz'

interface Props {
  verb: Verb
  onSubmit: (answers: {
    infinitive: string
    pastSimple: string
    pastParticiple: string
  }) => QuizResult
}

const props = defineProps<Props>()

const emit = defineEmits<{
  next: []
}>()

const answers = ref({
  infinitive: '',
  pastSimple: '',
  pastParticiple: '',
})

const result = ref<QuizResult | null>(null)
const showResults = ref(false)

const canSubmit = computed(() => {
  return (
    answers.value.infinitive.trim() !== ''
    && answers.value.pastSimple.trim() !== ''
    && answers.value.pastParticiple.trim() !== ''
  )
})

const isInfinitiveCorrect = computed(() => {
  if (!result.value) return false
  return (
    result.value.userAnswers.infinitive.trim().toLowerCase()
    === result.value.correctAnswers.infinitive.toLowerCase()
  )
})

const isPastSimpleCorrect = computed(() => {
  if (!result.value) return false
  return result.value.correctAnswers.pastSimple.some(
    correct =>
      correct.toLowerCase() === result.value!.userAnswers.pastSimple.trim().toLowerCase(),
  )
})

const isPastParticipleCorrect = computed(() => {
  if (!result.value) return false
  return result.value.correctAnswers.pastParticiple.some(
    correct =>
      correct.toLowerCase()
      === result.value!.userAnswers.pastParticiple.trim().toLowerCase(),
  )
})

const handleShowAnswer = () => {
  // Create a fake result to show correct answers
  const fakeResult: QuizResult = {
    isCorrect: false,
    correctAnswers: {
      infinitive: props.verb.infinitive,
      pastSimple: props.verb.pastSimple,
      pastParticiple: props.verb.pastParticiple,
    },
    userAnswers: {
      infinitive: '',
      pastSimple: '',
      pastParticiple: '',
    },
  }
  result.value = fakeResult
  showResults.value = true
}

const handleNextAfterShow = () => {
  // Reset form and emit next event
  answers.value = {
    infinitive: '',
    pastSimple: '',
    pastParticiple: '',
  }
  result.value = null
  showResults.value = false
  emit('next')
}

const handleSubmit = () => {
  if (!canSubmit.value) return

  // If already showing results and user clicked "Next", the parent will handle the transition
  if (showResults.value && result.value?.isCorrect) {
    return
  }

  const quizResult = props.onSubmit(answers.value)
  result.value = quizResult
  showResults.value = true

  // Auto-reset form after showing result (parent will call nextVerb)
  if (quizResult.isCorrect) {
    setTimeout(() => {
      answers.value = {
        infinitive: '',
        pastSimple: '',
        pastParticiple: '',
      }
      result.value = null
      showResults.value = false
    }, 2000)
  }
}

watch(
  () => props.verb,
  () => {
    // Reset form when verb changes
    answers.value = {
      infinitive: '',
      pastSimple: '',
      pastParticiple: '',
    }
    result.value = null
    showResults.value = false
  },
)
</script>

<style scoped>
.quiz-form {
  @apply w-full max-w-2xl mx-auto p-6 space-y-6;
}

.quiz-translation {
  @apply text-center mb-8;
}

.quiz-inputs {
  @apply space-y-4;
}

.input-group {
  @apply space-y-2;
}

.input-label {
  @apply block text-sm font-medium text-gray-700 dark:text-gray-300;
}

.quiz-input {
  @apply w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg
    focus:ring-2 focus:ring-blue-500 focus:border-transparent
    bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
    transition-colors;
}

.quiz-input.input-correct {
  @apply border-green-500 bg-green-50 dark:bg-green-900/20;
}

.quiz-input.input-incorrect {
  @apply border-red-500 bg-red-50 dark:bg-red-900/20;
}

.input-feedback {
  @apply text-sm mt-1;
}

.quiz-result {
  @apply mt-4;
}

.result-message {
  @apply p-4 rounded-lg text-center font-medium;
}

.result-success {
  @apply bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200;
}

.result-error {
  @apply bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200;
}

.quiz-actions {
  @apply flex gap-3;
}

.quiz-show-answer {
  @apply flex-1 py-3 px-6 bg-gray-500 hover:bg-gray-600
    text-white font-semibold rounded-lg
    transition-colors
    focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2;
}

.quiz-submit {
  @apply flex-1 py-3 px-6 bg-blue-600 hover:bg-blue-700
    text-white font-semibold rounded-lg
    transition-colors disabled:opacity-50 disabled:cursor-not-allowed
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2;
}

.quiz-auto-next {
  @apply text-center py-3;
}
</style>
