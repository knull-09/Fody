import { createApp } from 'vue'
import './style.css'
import router from './router'  
import App from './App.vue'


createApp(App)
.use(router)  // Tell Vue to use Vue Router
.mount('#app')  
