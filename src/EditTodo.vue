<script setup>
import { ref } from 'vue';
import { useTodolist } from './useTodolist';
import { useRoute, useRouter } from 'vue-router';

const todolist = useTodolist();
const router = useRouter()
const {id} = defineProps(['id'])
const route = useRoute()

const todo = ref(todolist.get(Number(id)).todo || '')
function editTodo() {
    todolist.update(Number(id), todo.value)   
    router.push('/todolist')
}
</script>

<template>
    <input type="text" v-model="todo" placeholder="todo">
    <button @click="editTodo">Edit todo</button>
</template>