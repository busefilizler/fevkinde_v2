import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import './styles/main.css'

const root = document.querySelector('#app')

// Canlıda sayfa hazır HTML olarak gelir, geliştirmede boş gelir.
const create = root.firstElementChild ? createSSRApp : createApp
create(App).mount(root)
