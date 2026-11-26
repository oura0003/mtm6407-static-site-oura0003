import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Lilia Ourabah',
  description: 'A portfolio of UX, web and campaign design by Lilia Ourabah.',
  base: '/mtm6407-static-site-oura0003/',
  themeConfig: {
    siteTitle: 'Lilia Ourabah',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Work', link: '/#selected-work' },
      { text: 'About', link: '/about' }
    ]
  }
})