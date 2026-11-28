<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  headingId: {
    type: String,
    default: undefined,
  },
})
</script>

<template>
  <section :aria-labelledby="headingId">
    <h2 :id="headingId">{{ title }}</h2>
    <slot />
  </section>
</template>
