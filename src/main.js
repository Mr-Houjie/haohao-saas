import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Antd from 'ant-design-vue'

import App from './App.vue'
import router from './router'
import setLayouts from './layouts'
import IconBase from './components/IconBase.vue'
import LoadMore from './directives/loadmore'
import Avatar from './components/Avatar.vue'
import User from './components/User.vue'
import PhoneCall from './components/PhoneCall.vue'

const app = createApp(App)

setLayouts(app)

app.use(createPinia())
app.use(router)
app.use(Antd)
app.use(LoadMore)
app.component('IconBase', IconBase)
app.component('Avatar', Avatar)
app.component('User', User)
app.component('PhoneCall', PhoneCall)
app.mount('#app')
