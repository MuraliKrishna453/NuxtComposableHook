import axios from "axios";
import { ref, watchEffect } from "vue";


export default function usePaginatedFetch() {
    const pageSize = 10;
    const products = ref([]);
    const loading = ref(false);
    const total = ref(0);
    const page = ref(1);
    const search = ref('');
    const baseUrl = 'https://dummyjson.com/products';

    const fetchProducts = async() => {
        try {
            loading.value = true;
            const url = search.value ? `${baseUrl}/search` : baseUrl
            const res = await axios.get(url, {
                params: {
                    skip: (page.value - 1) * pageSize,
                    limit: pageSize,
                    ...(search.value && { q: search.value})
                }
            });

            const data = res.data;
            products.value = data.products || [];
            total.value = data.total || 0;
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            loading.value = false
        }
    }

    watchEffect(fetchProducts);

    return {
        products,
        total,
        loading,
        page,
        totalPages: computed(() => Math.ceil(total.value / pageSize)),
        setSearch: (q) => {
            search.value = q;
            page.value = 1;
        },
        nextPage: () => {
            if (page.value < total.value / pageSize) {
                page.value++;
            }
        },
        prevPage: () => {
            if (page.value > 0) {
                page.value--;
            }
        }
    }
}


