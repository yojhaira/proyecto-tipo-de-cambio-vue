<template>
  <div class="flex justify-center md:justify-start w-full">
    <div
      class="w-full max-w-[420px] rounded-2xl bg-white/95 p-5 shadow-2xl ring-1 ring-black/5 backdrop-blur"
    >
      <TabSalePurcharse></TabSalePurcharse>

      <div class="wrapper-inputs-change--normal wrapper-inputs-change">
        <!-- Superior  -->
        <div class="w-full rounded-lg border border-slate-200 bg-white flex overflow-hidden">
          <div class="bg-slate-100 flex items-center justify-center w-1/3">
            <span class="text-sm text-slate-600 font-medium">
              {{ mode === 'USD_TO_PEN' ? 'Dólares' : 'Soles' }}
            </span>
          </div>

          <div class="flex-1 p-4">
            <div class="text-right">
              <div class="text-xs text-slate-500">Envías</div>

              <div class="flex justify-end">
                <div class="flex items-center space-x-2">
                  <span class="text-slate-400 text-base font-medium">
                    {{ mode === 'USD_TO_PEN' ? '$' : 'S/' }}
                  </span>

                  <input
                    type="text"
                    v-model="store.inputAmount"
                    inputmode="decimal"
                    class="w-32 bg-white border-none outline-none text-lg text-slate-900 placeholder-slate-400 text-right"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Center button -->
        <div class="flex justify-center">
          <ButtonCenter @click="store.toggleMode"></ButtonCenter>
        </div>

        <!-- inferior -->
        <div class="w-full rounded-lg border border-slate-200 bg-white flex overflow-hidden">
          <div class="bg-slate-100 flex items-center justify-center w-1/3">
            <span class="text-sm text-slate-600 font-medium">
              {{ mode === 'USD_TO_PEN' ? 'Soles' : 'Dólares' }}
            </span>
          </div>
          <div class="flex-1 p-4">
            <div class="text-right">
              <div class="text-xs text-slate-500">Recibes</div>
              <div class="text-lg font-semibold text-slate-900">
                {{
                  store.mode === 'USD_TO_PEN'
                    ? `S/ ${store.resultAmount || '0.00'}`
                    : `$ ${store.resultAmount || '0.00'}`
                }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <button class="bg-purple-600 hover:bg-purple-700 text-white mt-6 w-full py-2 rounded">
        Iniciar operación
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import TabSalePurcharse from './TabSalePurcharse.vue'
import ButtonCenter from './ButtonCenter.vue'
import { useRateStore } from '@/stores/rates'
import { storeToRefs } from 'pinia'

const store = useRateStore()
const { mode } = storeToRefs(store)
</script>
