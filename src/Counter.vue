<script setup>
import { useCounter } from './store';

const counter = useCounter();
counter.$subscribe((mutation, state) => {
    console.log(mutation);
    console.log(state); 
    // ini subs state
});

counter.$onAction((action) => {
    console.log(action);
    // ini subs action
})

function logDoubled() {
    console.log(counter.doubled);
    
}

// function handleClick() {
//     counter.counter++;
// }

// function handleReset() {
//     counter.$patch({
//         counter: 0
//     })
// }
</script>

<template>
    <div>
        <h1>Counter : {{ counter.counter }}</h1>
        <button @click="counter.increment">Increment</button>
        <button @click="counter.reset">Reset</button>
        <button @click="logDoubled">Doubled</button>
    </div>
</template>