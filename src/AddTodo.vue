<script setup>
import { ref } from 'vue';
import { useTodolist } from './useTodolist';
import { useRouter } from 'vue-router';

const todolist = useTodolist();
const router = useRouter()

const todo = ref('')
function addTodo() {
    todolist.add(todo.value)   
    router.push('/todolist')
}
</script>

<template>
    <h1>Add Todo</h1>
    <input type="text" v-model="todo" placeholder="todo">
    <button @click="addTodo">Add todo</button>
</template>