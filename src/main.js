import { createApp } from 'vue'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// Components
import App from './App.vue'

const vuetify = createVuetify({
    components,
    directives,
    theme: {
        defaultTheme: 'light',
        themes: {
            light: {
                colors: {
                    background: '#579BB1',
                    card: '#fffee0',
                    add: '#B3E2A7',
                    confirm: '#5E936C',
                    cancel: '#f44336',
                    backlog: '#DF9755',
                    inProgress: '#647FBC',
                    testing: '#FF8282',
                    done: '#41A67E',
                },
            },
        },
    }
})

createApp(App).use(vuetify).mount('#app')
