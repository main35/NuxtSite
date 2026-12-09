import { BunPm, definePackage } from '@opk/ts-pkg'

function fixPathScript(search: string, replace: string): string {
  return `replace-in-files --string='${search}' --replacement='${replace}' './**/*.{js,ts,vue}' '!./package.*' '!./node_modules' '!./nuxt' '!./output'`
}

export default definePackage({
  pm: BunPm,
  name: '@a35hie/nuxt-site',
  description: 'My personal website, built with Nuxt.',
  author: {
    name: 'ash',
    email: 'ash@a35.dev',
    url: 'https://a35.dev/',
  },
  version: '7.8.1',
  license: 'Apache-2.0',
  private: false,
  type: 'module',

  repository: {
    type: 'git',
    url: 'https://github.com/main35/NuxtSite',
  },

  scripts: {
    // code runs
    dev: 'nuxt dev --host 0.0.0.0 --port 5173',
    preview: 'bun run build && nuxt preview --port 4173',
    build: 'bun run fonts && nuxt build',
    ci: 'bun install && bun run build',

    // code style
    prettier: 'oxfmt --write .',
    fixPaths: [
      fixPathScript('@/data/', '$/'),
      fixPathScript('@/types/', ':/'),
      fixPathScript('@/components/', '+/'),
      fixPathScript('@/utils/', '&/'),
    ].join(' && '),
    lint: 'eslint . --fix',
    format: 'bun run prettier && bun run fixPaths && bun run lint',
    fastFormat: 'bun run prettier && bun run lint',

    // code prep
    verifyTranslations: 'bun run utils/verifyTranslations.ts',
    generate: 'nuxt generate',
    postinstall: 'nuxt prepare',
    fonts: 'bun scripts/subsetFonts.ts',
  },

  dependencies: {
    '@iconify/vue': '^5.0.4',
    '@nuxtjs/i18n': '^10.6.0',
    '@opk/ts-pkg': '^0.7.1',
    '@takumi-rs/core': '^2.18.1',
    '@takumi-rs/wasm': '^2.18.1',
    '@tsparticles/engine': '^4.5.3',
    '@tsparticles/preset-snow': '^4.5.3',
    '@tsparticles/vue3': '^4.5.3',
    cobe: '^0.6.5',
    'floating-vue': '^5.2.2',
    marked: '^17.0.3',
    'motion-v': '^2.8.0',
    'nuxt-shiki': '^0.3.2',
    'posthog-js': '^1.438.23',
    vue: '^3.5.47',
    'vue-progressive-blur': '^1.0.2',
    'vue-router': '^5.6.1',
  },

  devDependencies: {
    '@iconify-json/solar': '^1.2.18',
    '@nuxt/fonts': '^1.2.2',
    '@nuxt/icon': '2.6.5',
    '@types/node': '^26.6.11',
    '@types/subset-font': '^2.3.0',
    '@typescript-eslint/parser': '^8.56.1',
    eslint: '^10.0.2',
    'eslint-plugin-import': '^2.32.0',
    'eslint-plugin-simple-import-sort': '^12.1.1',
    'fast-glob': '^3.3.3',
    nuxt: '^4.7.1',
    'nuxt-og-image': '^7.3.1',
    'nuxtseo-devtools-host': '^1.0.3',
    oxfmt: '^0.82.0',
    'replace-in-files-cli': '^4.0.0',
    'sass-embedded': '^1.109.0',
    'subset-font': '^2.10.0',
    'vue-eslint-parser': '^10.4.1',
  },
})
