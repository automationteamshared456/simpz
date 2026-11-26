<script setup></script>

<template>
  <header class="main-header">
    <h1 class="main-header-logo">Simpz</h1>
    <nav class="main-header-nav">
      <ul class="main-header-navlist">
        <li><RouterLink class="main-header--navlinks" to="/">Products</RouterLink></li>
        <li><RouterLink class="main-header--navlinks" to="/orders">Orders</RouterLink></li>
      </ul>
    </nav>
  </header>
</template>

<style>
.main-header {
  background-color: #51cf66;
  padding: 1.5rem 3rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.main-header-logo {
  font-size: 2rem;
  color: #fff;
  font-weight: 800;
  text-decoration: none;
}

.main-header-navlist {
  list-style: none;
  display: flex;
  align-items: center;

  gap: 1rem;
}

.main-header--navlinks {
  text-decoration: none;
  color: #fff;
  font-weight: 600;
  font-size: 1.2rem;
  padding: 0.8rem 2.2rem;
  border-radius: 150px;
}
.main-header--navlinks:hover,
.main-header--navlinks:active,
.router-link-active {
  background-color: #b2f2bb;
  transition: all 0.3s;
  color: #343a40;
}
</style>
