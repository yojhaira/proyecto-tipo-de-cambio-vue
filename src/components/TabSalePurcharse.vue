<template>
  <div class="relative grid grid-cols-[1fr_1fr] gap-2 mb-10">
    <TabButton
      :label="'Dólar compra'"
      :price="purchase_price"
      :isActive="isUsdToPen"
      @click="store.setMode('USD_TO_PEN')"
    />

    <TabButton
      :label="'Dólar venta'"
      :price="sale_price"
      :isActive="!isUsdToPen"
      @click="store.setMode('PEN_TO_USD')"
    />
  </div>
</template>

<script setup lang="ts">
import TabButton from './TabButton.vue'
import { useRateStore } from '@/stores/rates'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

const store = useRateStore()
const { purchase_price, sale_price } = storeToRefs(store)
const isUsdToPen = computed(() => store.mode === 'USD_TO_PEN')
</script>
