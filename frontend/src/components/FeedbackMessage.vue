<script setup>
defineProps({
  type: {
    type: String,
    required: true,
    validator: (value) => ['loading', 'success', 'error', 'empty'].includes(value),
  },
  message: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <p
    :class="type === 'empty' ? 'empty-state' : `feedback feedback-${type}`"
    :role="type === 'error' ? 'alert' : 'status'"
  >
    {{ message }}
  </p>
</template>
