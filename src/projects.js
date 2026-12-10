import { createApp } from 'vue'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/nunito-sans'
import '@fontsource/caveat'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import ProjectsPage from './pages/ProjectsPage.vue'
import './style.css'

createApp(ProjectsPage)
  .use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        darkModeSelector: false,
      },
    },
  })
  .mount('#app')
