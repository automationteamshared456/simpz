<script setup>
import { useProductsStore } from '@/stores/products'

const productStore = useProductsStore()
</script>

<template>
  <section class="section-products">
    <div class="products-container" v-for="product in productStore.products">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="50"
        height="50"
        fill="#51cf66"
        viewBox="0 0 256 256"
      >
        <path
          d="M157.73,113.13A8,8,0,0,1,159.82,102L227.48,55.7a8,8,0,0,1,9,13.21l-67.67,46.3a7.92,7.92,0,0,1-4.51,1.4A8,8,0,0,1,157.73,113.13Zm80.87,85.09a8,8,0,0,1-11.12,2.08L136,137.7,93.49,166.78a36,36,0,1,1-9-13.19L121.83,128,84.44,102.41a35.86,35.86,0,1,1,9-13.19l143,97.87A8,8,0,0,1,238.6,198.22ZM80,180a20,20,0,1,0-5.86,14.14A19.85,19.85,0,0,0,80,180ZM74.14,90.13a20,20,0,1,0-28.28,0A19.85,19.85,0,0,0,74.14,90.13Z"
        ></path>
      </svg>
      <p class="product-name">{{ product.name }}</p>
      <button class="btn details-btn">See details</button>
      <input type="number" />
      <button class="btn add-btn">Add</button>
    </div>
  </section>
</template>

<style>
.section-products {
  display: flex;
}
.products-container {
  margin: 0.5rem 0.5rem;
  background-color: white;
  max-width: 10rem;
  height: 15rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.26);
  padding: 1rem;
  border-radius: 15px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  text-align: center;
  border-bottom: 5px solid #51cf66;
}
.product-name {
  font-weight: 600;
  margin-bottom: 1rem;
}

.btn {
  border: none;
  background: transparent;
  font-weight: 600;
  color: #51cf66;
  cursor: pointer;
}

input {
  width: 3rem;
  border: none;
  text-align: center;
  font-weight: 600;
}
</style>
