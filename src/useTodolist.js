import { defineStore } from "pinia";
import { reactive } from "vue";

let id = 0
export const useTodolist = defineStore('todolist', () => {
    const todos = reactive([])
    

    function add(todo) {
        todos.push({
            id: id++,
            todo
        })
    }

    function get(id) {
        return todos.find(todo => todo.id === id)
    }

    function remove(id) {
        const index = todos.findIndex(todo => todo.id === id)
        if (index !== -1) {
            todos.splice(index, 1)
        }
    }

    function update(id, name) {
        const index = todos.findIndex(todo => todo.id === id)
        if (index !== -1) {
            todos[index].todo = name
        }

    }

    return {
        todos, add, get, remove, update
    }
})