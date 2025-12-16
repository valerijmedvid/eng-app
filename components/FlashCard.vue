<template>
  <div
    class="flashcard-container"
    @click="handleFlip"
  >
    <div
      class="flashcard"
      :class="{ flipped: isFlipped }"
    >
      <div class="flashcard-front">
        <div class="flashcard-content">
          <slot name="front">
            {{ front }}
          </slot>
        </div>
      </div>
      <div class="flashcard-back">
        <div class="flashcard-content">
          <slot name="back">
            {{ back }}
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  front?: string
  back?: string
  isFlipped?: boolean
  clickable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isFlipped: false,
  clickable: true,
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

const handleFlip = () => {
  if (props.clickable) {
    isFlipped.value = !isFlipped.value
    emit('flip', isFlipped.value)
  }
}
</script>

<style scoped>
.flashcard-container {
  perspective: 1000px;
  width: 100%;
  max-width: 500px;
  height: 300px;
  margin: 0 auto;
}

.flashcard {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.6s;
}

.flashcard.flipped {
  transform: rotateY(180deg);
}

.flashcard-front,
.flashcard-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.flashcard-front {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.flashcard-back {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  transform: rotateY(180deg);
}

.flashcard-content {
  padding: 2rem;
  text-align: center;
  font-size: 1.5rem;
  font-weight: 600;
}

.flashcard-container:has(.clickable) {
  cursor: pointer;
}
</style>
