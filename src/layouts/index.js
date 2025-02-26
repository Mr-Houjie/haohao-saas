import DefaultLayout from './Default.vue'
import AppLayout from './App.vue'

export default (app) => {
  app.component('layout-default', DefaultLayout)
  app.component('layout-app', AppLayout)
}