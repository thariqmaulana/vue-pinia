import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useCounter = defineStore('counter', () => {
    const counter = ref(0);

    function increment() {
        counter.value++;
    }

    function reset() {
        counter.value = 0;
    }

    const doubled = computed(() => {
        console.log('call doubled');
        return counter.value * 2;
        // jika dipanggil kedua kali. maka langsung return saja dia
    })

    return {
        counter,
        increment,
        reset,
        doubled
    };
});