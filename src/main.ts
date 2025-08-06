import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { initialStore } from './domain/stores/store'
import { router } from './app.router'

//createApp(App).mount('#app')

const app = createApp(App)

initialStore(app);

app.use(router)

app.mount("#app")

