import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products', function () {
  const products = ref([
    { id: 1, name: 'Hydrating Light Moisturiser', category: 'Skincare', inStock: true },
    { id: 2, name: 'Refreshing Facial Gel Wash', category: 'Skincare', inStock: true },
    { id: 3, name: 'Micellar Cleansing Water', category: 'Skincare', inStock: false },
  ])

  return {
    products,
  }
})
