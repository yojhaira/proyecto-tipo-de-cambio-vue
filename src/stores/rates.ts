import { defineStore } from 'pinia'

export const useRateStore = defineStore('rates', {
  state: () => ({
    purchase_price: 0,
    sale_price: 0,
    mode: 'USD_TO_PEN' as 'USD_TO_PEN' | 'PEN_TO_USD',
    inputAmount: 0,
  }),

  getters: {
    resultAmount(state) {
      if (state.mode === 'USD_TO_PEN') {
        return (state.inputAmount * state.purchase_price).toFixed(2)
      } else {
        return (state.inputAmount / state.sale_price).toFixed(2)
      }
    },
  },

  actions: {
    setRates(purchase_price: number, sale_price: number) {
      this.purchase_price = purchase_price
      this.sale_price = sale_price
    },
    toggleMode() {
      this.mode = this.mode === 'USD_TO_PEN' ? 'PEN_TO_USD' : 'USD_TO_PEN'
    },
    setMode(newMode: 'USD_TO_PEN' | 'PEN_TO_USD') {
      this.mode = newMode
    },
  },
})
