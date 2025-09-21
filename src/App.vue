<template>
  <main class="min-h-screen bg-gradient-to-br from-brand-800 via-brand-700 to-brand-500">
    <section
      class="container grid min-h-screen grid-cols-1 items-center gap-10 py-14 md:grid-cols-2"
    >
      <SectionText />

      <ExchangeCard />
    </section>

    <div
      class="pointer-events-none fixed inset-x-0 bottom-0 hidden h-24 bg-gradient-to-t from-black/10 to-transparent md:block"
    ></div>
  </main>
</template>

<script setup lang="ts">
import ExchangeCard from './components/ExchangeCard.vue'
import SectionText from './components/SectionText.vue'
import { onMounted } from 'vue'
import { listenToRates } from './firebase'
import { useRateStore } from './stores/rates'

const store = useRateStore()

onMounted(() => {
  listenToRates((data) => {
    store.setRates(data.purchase_price, data.sale_price)
  })
})
</script>
