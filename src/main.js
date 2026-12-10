import { createApp } from 'vue'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/nunito-sans'
import '@fontsource/caveat'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import App from './App.vue'
import './style.css'

createApp(App)
  .use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        darkModeSelector: false,
      },
    },
  })
  .mount('#app')
