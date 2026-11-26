<script setup>
import Products from '../products/Products.vue';
</script>

<template>
  <section class="section-homepage">
    <div class="container">
      <Products></Products>
    </div>
    <div class="container">
      <p>Grid 2</p>
    </div>
  </section>
</template>

<style>
.container {
  margin: 1.2rem 0rem;
  background-color: aliceblue;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.26);
  padding: 1rem;
  border-radius: 12px;
}

.section-homepage {
  display: grid;
  grid-template-columns: 1fr 40rem;
  column-gap: 0.5rem;
  padding: 1rem;
}
</style>
