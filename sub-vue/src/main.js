import './public-path'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createStore } from 'vuex'
import { store as commonStore } from 'common'
import 'common/src/demo.css'
import App from './App.vue'
import routes from './router'

let instance
let cleanup

async function render(props = {}) {
  const target = (props.container || document).querySelector('#app')
  if (!target) throw new Error('Vue 子应用缺少挂载容器')
  const store = createStore({})
  const router = createRouter({
    history: createWebHistory(props.routerBase || process.env.BASE_URL),
    routes
  })
  cleanup = commonStore.globalRegister(store, props)
  instance = createApp(App, { hostBase: props.hostBase })
  instance.use(store).use(router).mount(target)
  try {
    await router.isReady()
  } catch (error) {
    await unmount()
    throw error
  }
}

if (!window.__POWERED_BY_QIANKUN__) render().catch(error => console.error(error))
export async function bootstrap() {}
export async function mount(props) { await render(props) }
export async function unmount() {
  instance?.unmount()
  instance = undefined
  cleanup?.()
  cleanup = undefined
}
