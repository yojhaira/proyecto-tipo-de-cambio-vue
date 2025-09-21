<template>
  <button
   @click="$emit('click')"
    type="button"
    class="-mt-6 rounded-full border-2 border-violet-200 bg-violet-600 text-white shadow-lg p-3 hover:bg-violet-700"
    aria-label="Intercambiar"
  >
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-5 w-5">
      <path
        d="M4 7h11.586l-2.293-2.293a1 1 0 1 1 1.414-1.414l4.5 4.5a1 1 0 0 1 0 1.414l-4.5 4.5a1 1 0 1 1-1.414-1.414L15.586 9H4a1 1 0 1 1 0-2Zm16 10H8.414l2.293 2.293a1 1 0 0 1-1.414 1.414l-4.5-4.5a1 1 0 0 1 0-1.414l4.5-4.5a1 1 0 1 1 1.414 1.414L8.414 15H20a1 1 0 1 1 0 2Z"
      />
    </svg>
  </button>
</template>
<script setup lang="ts">
defineEmits(['click'])
</script>
