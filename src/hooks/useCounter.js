import { computed, ref } from 'vue'

export function useCounter(initialValue = 0, step = 1) {
  const count = ref(initialValue)

  const isZero = computed(() => count.value === 0)

  const increment = () => {
    count.value += step
  }

  const decrement = () => {
    count.value -= step
  }

  const reset = () => {
    count.value = initialValue
  }

  return {
    count,
    isZero,
    increment,
    decrement,
    reset
  }
}
