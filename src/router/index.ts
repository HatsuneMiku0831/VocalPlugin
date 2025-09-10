import {createRouter, createWebHistory} from 'vue-router'
import InfoView from "@/views/InfoView.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/index.html',
            name: 'Info',
            component: InfoView
        },
        {
            path: '/Singer',
            name: 'Singer',
            component: () => import('../views/MainView.vue')
        },
        {
            path: '/Song',
            name: 'Song',
            component: () => import('../views/SongsView.vue')
        }

    ]
})

export default router
