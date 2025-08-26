<template>
    <div>
        <p v-if="loading">Loading...</p>
        <ul v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <li v-for="item in products" :key="item.id" class="border p-2">
            <NuxtLink
                :to="`/products/${item.id}`"
                target="_blank"
                rel="noopener noreferrer"
                class="text-blue-500 hover:underline"
            ><strong>{{ item.title }}</strong>
            </NuxtLink>
            <p>\ $ {{ item.price }}</p>
          </li>
        </ul>
    </div>
</template>

<script setup>
 defineProps({
    products: Array,
    loading: Boolean
 });
</script>