import { configApp } from '@adonisjs/eslint-config'

export default [
  // The preset matches .vue files since 3.1 but brings no Vue parser, so every SFC would be a
  // parsing error. vue-tsc and Prettier cover them; linting them needs eslint-plugin-vue.
  { ignores: ['**/*.vue'] },
  ...configApp(),
  {
    files: ['database/schema.ts'],
    rules: {
      'prettier/prettier': 'off',
    },
  },
]
