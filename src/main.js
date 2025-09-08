import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router';
import Counter from './Counter.vue';
import ListTodo from './ListTodo.vue';
import AddTodo from './AddTodo.vue';
import EditTodo from './EditTodo.vue';

const pinia = createPinia();

const router = createRouter({
    routes: [
        {
            path: '/counter',
            component: Counter,
        },
        {
            path: '/todolist',
            children: [
                {
                    path: '',
                    component: ListTodo,
                },
                {
                    path: 'add',
                    component: AddTodo
                },
                {
                    name: 'todo-edit',
                    path: ':id/edit',
                    component: EditTodo,
                    props: true
                }
            ]
        }
    ],
    history: createWebHistory(),
});


createApp(App).use(router).use(pinia).mount('#app')
