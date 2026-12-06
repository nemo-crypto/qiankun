import Home from '../views/Home.vue'
export default [
  { path: '/', component: Home },
  { path: '/about', component: () => import(/* webpackChunkName: "about" */ '../views/About.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]
