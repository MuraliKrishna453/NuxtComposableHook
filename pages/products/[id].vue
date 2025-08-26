<template>
   <div class="p-6"  v-if="product">
     <h1 class="text-2xl fond-bold mb-4">{{ product.title }}</h1>
     <p class="mb-2">{{ product.description }}</p>
     <p class="text-xl text-green-600 mb-4">\$ {{ product.price }}</p>
     <NuxtImg v-if="product.thumbnail" :src="product.thumbnail" :alt="product.title" class="rounded mt-4" width="300" height="300"/>
   </div>
   <div v-else class="p-6 text-red-500">Product not found or loading failed. </div>
</template>

<script setup>
import axios from 'axios';

const route = useRoute();
const { data: product, error } = await useAsyncData('product', async () => {
  try {
    const res = await axios.get(`https://dummyjson.com/products/${route.params.id}`)
    return res.data
  } catch (e) {
    console.error('Error fetching product:', e)
    return null
  }
})


// Use watchEffect to safely react to data
watchEffect(() => {
  if (product.value) {
    useHead({
      title: `${product.value.title} - Product Details | Dealify`,
      meta: [
        {
          name: 'description',
          content: product.value.description
        }
      ]
    })
  }
})


</script>