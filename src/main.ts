import { createPinia } from 'pinia';
import { createVueMdb } from 'vue-mdbootstrap';
import App from '@/App.vue';
import router from '@/router';

import 'vue-mdbootstrap/styles';
import 'vue-mdbootstrap/theme-light';
import '@/assets/main.css';

const app = createVueMdb(App);

app.use(createPinia()).use(router).mount('#app');
