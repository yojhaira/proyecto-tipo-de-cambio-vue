<template>
  <div
    @click="onClick"
    :class="[
      'p-3 h-20 flex flex-col justify-center text-center transition-colors',
      isActive
        ? 'text-violet-700 font-semibold border-b-4 border-violet-600 pb-2'
        : 'text-slate-500 pb-2',
    ]"
  >
    <div class="text-xs">{{ label }}</div>
    <div class="text-sm">S/ {{ price.toFixed(3) }}</div>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'
defineProps<{
  label: string
  price: number
  isActive: boolean
}>()

const emit = defineEmits(['click'])

function onClick() {
  emit('click')
}
</script>
