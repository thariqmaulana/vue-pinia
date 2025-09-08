<script setup>
import { useTodolist } from './useTodolist';

const todolist = useTodolist();

</script>

<template>
    <h1>List Todo</h1>
    <RouterLink to="/todolist/add">Add Todo</RouterLink>

    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Actions</th>
            </tr>
        </thead>

        <tbody>
            <tr v-for="todo in todolist.todos" :key="todo.id">
                <td>{{ todo.id }}</td>
                <td>{{ todo.todo }}</td>
                <td><RouterLink :to="{name: 'todo-edit', params: {id: todo.id}}" >Edit</RouterLink></td>
                <td><button @click="todolist.remove(todo.id)">Delete</button></td>
            </tr>
        </tbody>
    </table>
</template>