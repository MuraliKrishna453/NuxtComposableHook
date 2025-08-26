<template>
    <div class="flex gap-4 mb-4">
        <input 
         v-model="search"
         @keydown.enter="emitSearch"
         placeholder="Search for products..."
         class="border px-2 py-1"
        />
    <button @click="emitSearch">Search</button>
    </div>
</template>

<script setup>
import { ref } from 'vue';


const search = ref('');
const emit = defineEmits(['onSearch']);

const emitSearch = () => {
    emit('onSearch', search.value);
};

</script>