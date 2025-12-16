<template>
  <FlashCard
    :is-flipped="isFlipped"
    :clickable="true"
    @flip="handleFlip"
  >
    <template #front>
      <div class="verb-card-content">
        <p class="verb-translation">
          {{ verb.translation }}
        </p>
      </div>
    </template>
    <template #back>
      <div class="verb-card-content">
        <div class="verb-forms">
          <div class="verb-form-item">
            <span class="verb-form-label">Infinitive:</span>
            <span class="verb-form-value">{{ verb.infinitive }}</span>
          </div>
          <div class="verb-form-item">
            <span class="verb-form-label">Past Simple:</span>
            <span class="verb-form-value">{{ verb.pastSimple.join(', ') }}</span>
          </div>
          <div class="verb-form-item">
            <span class="verb-form-label">Past Participle:</span>
            <span class="verb-form-value">{{ verb.pastParticiple.join(', ') }}</span>
          </div>
        </div>
      </div>
    </template>
  </FlashCard>
</template>

<script setup lang="ts">
import type { Verb } from '~/types/verb'

interface Props {
  verb: Verb
  isFlipped?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isFlipped: false,
})

const emit = defineEmits<{
  flip: [flipped: boolean]
}>()

const isFlipped = ref(props.isFlipped)

watch(
  () => props.isFlipped,
  (newValue) => {
    isFlipped.value = newValue
  },
)

const handleFlip = (flipped: boolean) => {
  isFlipped.value = flipped
  emit('flip', flipped)
}
</script>

<style scoped>
.verb-card-content {
  @apply w-full h-full flex flex-col items-center justify-center p-6;
}

.verb-translation {
  @apply text-3xl font-bold text-center;
}

.verb-forms {
  @apply space-y-4 w-full;
}

.verb-form-item {
  @apply flex flex-col items-center space-y-2;
}

.verb-form-label {
  @apply text-sm font-medium opacity-80;
}

.verb-form-value {
  @apply text-2xl font-semibold;
}
</style>
