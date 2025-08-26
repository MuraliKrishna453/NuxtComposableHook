<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Product Search</h1>
    <SearchBar @onSearch="handleSearch" />
    <ProductList :products="products" :loading="loading" />
     <div class="flex justify-between mt-4">
      <button @click="prevPage" :disabled="page <= 1" class="px-4 py-2 bg-gray-200 rounded">
        Previous
      </button>
      <span>Page {{ page }} of {{ totalPages }}</span>
      <button @click="nextPage" :disabled="page >= totalPages" class="px-4 py-2 bg-gray-200 rounded">
        Next
      </button>
     </div>
  </div>
</template>

<script setup>
useHead({
  title: 'Home - Product Search | Dealify',
  meta: [
    {
      name: 'description',
      content: 'Search for products using our powerful search bar.'
    }
  ]
})


import SearchBar from '../components/SearchBar.vue';
import ProductList from '../components/ProductList.vue';
import usePaginatedFetch from '../composables/usePaginatedFetch';

const { products, setSearch, totalPages, loading, nextPage, page, prevPage} = usePaginatedFetch();

const handleSearch = (q) => {
   setSearch(q);
}

</script>