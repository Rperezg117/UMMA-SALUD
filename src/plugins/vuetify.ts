import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import { ummaTheme } from '../theme/ummaTheme'

export const vuetify = createVuetify({
  theme: {
    defaultTheme: 'ummaDark',
    themes: { ummaDark: ummaTheme },
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
})